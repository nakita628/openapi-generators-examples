import { Elysia, t } from 'elysia'
import { FunctionModel } from './model'

export const functionModule = new Elysia().post('/function/:functionName', ({ params }) => { throw new Error('Not implemented') }, {
  params: FunctionModel.InvokeFunctionParams,
  response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
  detail: {
    tags: ['function'],
    summary:
      'Synchronously invoke a function defined in te default OpenFaaS namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n',
    description: 'Invoke a function in the default OpenFaaS namespace.',
    operationId: 'InvokeFunction',
  },
})
