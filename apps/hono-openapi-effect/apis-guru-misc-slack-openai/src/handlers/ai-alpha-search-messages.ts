import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.annotate({
                    description: 'Boolean indicating whether or not the request was successful',
                  }),
                  results: Schema.optionalKey(Schema.Array(ResultSchema)),
                }),
              ),
            ),
          },
        },
        description: 'Success response',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
