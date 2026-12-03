import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  describeRoute({
    operationId: 'ValidateEntity',
    tags: ['Entity'],
    description: 'Validate that a passed in entity has no errors in schema.',
    responses: {
      '200': { description: 'Ok' },
      '400': {
        description: 'Validation errors.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  errors: Type.Array(
                    Type.Object(
                      { name: Type.String(), message: Type.String() },
                      { additionalProperties: Type.Any() },
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({ location: Type.String(), entity: Type.Record(Type.String(), Type.Any()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
