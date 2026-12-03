import { Elysia, t } from 'elysia'
import { EventsModel } from './model'

export const events = new Elysia().get('/events/event-socket', () => { throw new Error('Not implemented') }, {
  response: { default: t.Void() },
  detail: {
    tags: ['all', 'events'],
    description:
      'Retrieve events as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
    operationId: 'getEventsEventSocket',
  },
})
