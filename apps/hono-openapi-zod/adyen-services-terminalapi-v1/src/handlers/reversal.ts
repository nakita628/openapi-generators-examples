import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ReversalRequestSchema, ReversalResponseSchema } from '../components'

export const reversalHandler = new Hono().post(
  '/reversal',
  describeRoute({
    description:
      'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
    summary: 'Reversal Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ReversalResponseSchema) } },
        description:
          'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
      },
    },
  }),
  validator('json', ReversalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
