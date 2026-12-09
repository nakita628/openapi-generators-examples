import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const webhooksHandler = new Hono().post(
  '/webhook',
  describeRoute({
    summary: 'Event Webhook',
    tags: ['Webhooks'],
    description:
      "Webhooks allow you to be notified of events as they happen on your Fire accounts. The below sample response shows how a webhook from Fire will arrive at your server. See our 'Webhooks' guide for more detailed information.",
    responses: {
      '200': {
        description:
          'A 200 response is required from your server. Returns a 200 response to indicate that the data was received successfully.',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
