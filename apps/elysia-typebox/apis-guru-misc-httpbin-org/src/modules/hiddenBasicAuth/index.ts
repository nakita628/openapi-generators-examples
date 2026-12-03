import { Elysia, t } from 'elysia'
import { HiddenBasicAuthModel } from './model'

export const hiddenBasicAuth = new Elysia().get(
  '/hidden-basic-auth/:user/:passwd',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: HiddenBasicAuthModel.getHiddenBasicAuthByUserByPasswdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using HTTP Basic Auth.',
      operationId: 'getHiddenBasicAuthByUserByPasswd',
    },
  },
)
