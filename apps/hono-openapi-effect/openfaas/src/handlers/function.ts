import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
