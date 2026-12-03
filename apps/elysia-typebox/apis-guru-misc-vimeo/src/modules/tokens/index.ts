import { Elysia, t } from 'elysia'
import { TokensModel } from './model'

export const tokens = new Elysia().delete('/tokens', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Revoke the current access token',
    description:
      'This method enables an app to notify the API that it is done with a token and that the token can be discarded.',
    operationId: 'delete_token',
  },
})
