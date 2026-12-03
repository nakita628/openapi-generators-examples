import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const eventsHandler = new Hono().get(
  '/events/event-socket',
  describeRoute({
    description:
      'Retrieve events as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
    responses: { default: { description: '<No description>' } },
    tags: ['all', 'events'],
  }),
  (c) => { throw new Error('Not implemented') },
)
