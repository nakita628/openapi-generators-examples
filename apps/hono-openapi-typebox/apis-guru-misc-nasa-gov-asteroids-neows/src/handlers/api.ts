import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProjectSchema } from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api',
    describeRoute({
      description: 'Returns the swagger specification for the API.',
      responses: {
        '200': { description: 'Successful response' },
        default: { description: 'Object not found.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id:.format',
    describeRoute({
      description: 'Returns information about a specific technology project.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          '.format': Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects:.format',
    describeRoute({
      description: 'Returns a list of available technology project IDs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    lastUpdated: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    lastUpdated: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ '.format': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updatedSince: Type.String({ format: 'date' }),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
