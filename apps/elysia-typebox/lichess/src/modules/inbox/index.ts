import { Elysia } from 'elysia'
import { ErrorSchema, OkSchema } from '../../components/schemas'
import { InboxModel } from './model'

export const inbox = new Elysia()
  .model({ Error: ErrorSchema, Ok: OkSchema })
  .post('/inbox/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxModel.inboxUsernameParams,
    body: InboxModel.inboxUsernameBody,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Send a private message',
      description: 'Send a private message to another player.\n',
      operationId: 'inboxUsername',
      security: [{ OAuth2: ['msg:write'] }],
    },
  })
