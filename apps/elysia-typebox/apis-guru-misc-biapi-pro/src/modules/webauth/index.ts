import { Elysia, t } from 'elysia'
import { WebauthModel } from './model'

export const webauth = new Elysia().get('/webauth', ({ body }) => { throw new Error('Not implemented') }, {
  body: WebauthModel.getWebauthBody,
  response: { 200: t.Void() },
  detail: {
    tags: ['Authentication', 'Transfer'],
    summary: 'First step to establish an oAuth2 connection.',
    description:
      'The route encapsulate 2 functionalities: 1. Create or update a connection through oAuth2 session.<br><br>2. Execute a transfer through OAuth2 session.',
    operationId: 'getWebauth',
  },
})
