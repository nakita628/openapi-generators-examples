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

export const asyncFunctionHandler = new Hono()
  .post(
    '/async-function/:functionName',
    describeRoute({
      operationId: 'InvokeAsync',
      description: 'Invoke a function asynchronously',
      summary:
        'Invoke a function asynchronously in the default OpenFaaS namespace\n\nAny additional path segments and query parameters will be passed to the function as is.\n\nSee https://docs.openfaas.com/reference/async/.\n',
      tags: ['function'],
      responses: {
        '202': { description: 'Request accepted and queued' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/async-function/:functionName.:namespace',
    describeRoute({
      operationId: 'InvokeAsyncNamespaced',
      description: 'Invoke a function asynchronously in an OpenFaaS namespace.',
      summary:
        'Invoke a function asynchronously in an OpenFaaS namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n\nSee https://docs.openfaas.com/reference/async/.\n',
      tags: ['function'],
      responses: {
        '202': { description: 'Request accepted and queued' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ functionName: Type.String(), namespace: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
