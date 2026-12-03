import { Elysia, t } from 'elysia'
import { BasicAuthModel } from './model'

export const basicAuth = new Elysia().get('/basic-auth/:user/:passwd', ({ params }) => { throw new Error('Not implemented') }, {
  params: BasicAuthModel.getBasicAuthByUserByPasswdParams,
  response: { 200: t.Void(), 401: t.Void() },
  detail: {
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    operationId: 'getBasicAuthByUserByPasswd',
  },
})
