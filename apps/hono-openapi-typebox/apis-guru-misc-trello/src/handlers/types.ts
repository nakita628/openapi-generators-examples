import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const typesHandler = new Hono().get(
  '/types/:id',
  describeRoute({
    operationId: 'getTypesById',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    security: [{ api_key: [] }, { api_token: [] }],
    summary: 'getTypesById()',
    tags: ['type'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
  validator('query', toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
