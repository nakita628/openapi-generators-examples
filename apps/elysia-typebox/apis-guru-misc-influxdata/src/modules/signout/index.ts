import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SignoutModel } from './model'

export const signout = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/signout', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SignoutModel.PostSignoutHeaders,
    response: { 204: t.Void(), 401: 'Error', default: 'Error' },
    detail: { tags: [], summary: 'Expire the current session', operationId: 'PostSignout' },
  })
