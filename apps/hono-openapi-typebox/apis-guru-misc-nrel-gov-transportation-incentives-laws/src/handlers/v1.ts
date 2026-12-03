import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CategoryResultsSchema, LawResultSchema, PocResultsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .get(
    '/v1/category-list.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_categories',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CategoryResultsSchema)) } },
          description: 'Successful request',
        },
      },
      summary: 'Return the law categories for a given category type.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          output_format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          type: Type.Optional(
            Type.Union([
              Type.Literal('tech'),
              Type.Literal('user'),
              Type.Literal('regulation'),
              Type.Literal('incentive'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pocs.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_pocs',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PocResultsSchema)) } },
          description: 'Successful request',
        },
      },
      summary: 'Get the points of contact for a given jurisdiction.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          output_format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          jurisdiction: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:id.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_id',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(LawResultSchema)) } },
          description: 'Successful request',
        },
      },
      summary: "Fetch the details of a specific law given the law's ID.",
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          output_format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          poc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expired: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
