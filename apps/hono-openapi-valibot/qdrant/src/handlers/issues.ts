import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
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
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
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
