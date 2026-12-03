import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorREGISTRYNOTFOUNDResponse } from '../components'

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

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  describeRoute({
    operationId: 'getAPIRegistry',
    summary: 'Retrieve an entry from the API Registry',
    description: "Get an API definition file that's been uploaded to ReadMe.",
    tags: ['API Registry'],
    responses: {
      '200': {
        description: 'Successfully retrieved API registry entry.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
      },
      '404': ErrorREGISTRYNOTFOUNDResponse,
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
