import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, NitroSchema } from '../components'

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

export const peopleHandler = new Hono().get(
  '/people',
  describeRoute({
    description:
      'The People feed allows you to search for the people and groups that contribute to programmes. This is the starting point for cast and crew credits, as well as finding contributors using external IDs (such as Wikipedia URLs)',
    operationId: 'listPeople',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Find the people behind and in programmes: cast, crew, guests and more',
    tags: ['feeds'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        authority: Type.Optional(Type.String()),
        has_external_id: Type.Optional(
          Type.Array(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        ),
        id: Type.Optional(Type.Array(Type.String())),
        id_type: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partner_id: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        partner_pid: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.String({
                pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
                minLength: 8,
                default: 's0000001',
              }),
            ),
          ),
        ),
        pid: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        programme: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
