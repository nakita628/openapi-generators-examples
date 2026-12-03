import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponseSchema, CollectionsAliasesResponseSchema, UsageSchema } from '../components'

export const aliasesHandler = new Hono().get(
  '/aliases',
  describeRoute({
    tags: ['Aliases'],
    summary: 'List collections aliases',
    description: 'Get list of all existing collections aliases',
    operationId: 'get_collections_aliases',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'usage?': type(UsageSchema).or('unknown | null'),
                'time?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('Time spent to process this request'),
                'status?': 'string',
                'result?': CollectionsAliasesResponseSchema,
              }),
            ),
          },
        },
      },
      default: {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
      '4XX': {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
