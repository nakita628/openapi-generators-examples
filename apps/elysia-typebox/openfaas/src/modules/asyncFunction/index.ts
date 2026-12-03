import { Elysia, t } from 'elysia'
import { AsyncFunctionModel } from './model'

export const asyncFunction = new Elysia().post(
  '/async-function/:functionName',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: AsyncFunctionModel.InvokeAsyncParams,
    response: { 202: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['function'],
      summary:
        'Invoke a function asynchronously in the default OpenFaaS namespace\n\nAny additional path segments and query parameters will be passed to the function as is.\n\nSee https://docs.openfaas.com/reference/async/.\n',
      description: 'Invoke a function asynchronously',
      operationId: 'InvokeAsync',
    },
  },
)
