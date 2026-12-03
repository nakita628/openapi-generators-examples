import { Elysia, t } from 'elysia'
import { PasswordForgottenModel } from './model'

export const passwordForgotten = new Elysia()
  .get('/password_forgotten', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'password_forgotten'], operationId: 'getPasswordForgotten' },
  })
  .post('/password_forgotten', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PasswordForgottenModel.postPasswordForgottenQuery,
    headers: PasswordForgottenModel.postPasswordForgottenHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'password_forgotten'], operationId: 'postPasswordForgotten' },
  })
  .get('/password_forgotten/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: PasswordForgottenModel.getPasswordForgottenKeyParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'password_forgotten'], operationId: 'getPasswordForgottenKey' },
  })
  .post('/password_forgotten/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PasswordForgottenModel.postPasswordForgottenKeyParams,
    query: PasswordForgottenModel.postPasswordForgottenKeyQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'password_forgotten'], operationId: 'postPasswordForgottenKey' },
  })
