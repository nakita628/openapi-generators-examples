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

export const functionHandler = new Hono()
  .post(
    '/function/:functionName',
    describeRoute({
      operationId: 'InvokeFunction',
      description: 'Invoke a function in the default OpenFaaS namespace.',
      summary:
        'Synchronously invoke a function defined in te default OpenFaaS namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n',
      tags: ['function'],
      responses: {
        '200': { description: 'Value returned from function' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/function/:functionName.:namespace',
    describeRoute({
      operationId: 'InvokeFunctionNamespaced',
      description: 'Invoke a function in an OpenFaaS namespace.',
      summary:
        'Synchronously invoke a function defined in the specified namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n',
      tags: ['function'],
      responses: {
        '200': { description: 'Value returned from function' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ functionName: Type.String(), namespace: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
