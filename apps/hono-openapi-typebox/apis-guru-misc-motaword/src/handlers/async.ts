import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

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

export const asyncHandler = new Hono().get(
  '/async/download',
  describeRoute({
    description:
      'Download the result of an async operation that you have requested in other endpoints.',
    operationId: 'downloadAsync',
    responses: {
      '200': {
        content: {
          'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'File',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'ProjectNotFound',
      },
    },
    summary: 'Download result of an async operation',
    tags: ['Async'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ async_request_key: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
