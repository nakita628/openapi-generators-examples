import { Elysia, t } from 'elysia'
import { CurrentAccessTokenSchema, UserMetaSchema } from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({ CurrentAccessToken: CurrentAccessTokenSchema, UserMeta: UserMetaSchema })
  .get('/token', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CurrentAccessToken' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Get the currently authenticated token',
      operationId: 'getCurrentToken',
    },
  })
  .delete('/token', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Delete the currently authenticated token',
      operationId: 'deleteCurrentToken',
    },
  })
