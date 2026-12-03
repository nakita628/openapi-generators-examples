import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponseSchema, UsageSchema } from '../components'

export const issuesHandler = new Hono()
  .get(
    '/issues',
    describeRoute({
      summary: 'Get issues',
      description: 'Get a report of performance issues and configuration suggestions',
      operationId: 'get_issues',
      tags: ['Beta'],
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': { description: 'error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issues',
    describeRoute({
      summary: 'Clear issues',
      description: 'Removes all issues reported so far',
      operationId: 'clear_issues',
      tags: ['Beta'],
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
                  'result?': 'boolean',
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
