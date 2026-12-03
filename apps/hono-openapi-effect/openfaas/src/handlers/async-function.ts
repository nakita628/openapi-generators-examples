import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
