import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ok: v.pipe(
                  v.boolean(),
                  v.description('Boolean indicating whether or not the request was successful'),
                ),
                results: v.optional(v.array(ResultSchema)),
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
