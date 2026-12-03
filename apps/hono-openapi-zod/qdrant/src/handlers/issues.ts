import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
                z.object({
                  usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
                  time: z
                    .float32()
                    .meta({ description: 'Time spent to process this request', examples: [0.002] })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ examples: ['ok'] })
                    .exactOptional(),
                  result: z.boolean().exactOptional(),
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
