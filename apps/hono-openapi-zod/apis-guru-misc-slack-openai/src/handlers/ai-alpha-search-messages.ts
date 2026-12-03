import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResultSchema, SearchRequestSchema } from '../components'

export const aiAlphaSearchMessagesHandler = new Hono().post(
  '/ai.alpha.search.messages',
  describeRoute({
    description: 'Search for messages matching a query',
    operationId: 'ai_alpha_search_messages',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                ok: z
                  .boolean()
                  .meta({
                    description: 'Boolean indicating whether or not the request was successful',
                  }),
                results: z.array(ResultSchema).exactOptional(),
              }),
            ),
          },
        },
        description: 'Success response',
      },
    },
  }),
  validator('json', SearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
