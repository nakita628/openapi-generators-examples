import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SigninModel } from './model'

export const signin = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/signin', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SigninModel.PostSigninHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Exchange basic auth credentials for session',
      operationId: 'PostSignin',
      security: [{ BasicAuth: [] }],
    },
  })
