import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
                result: CollectionsAliasesResponseSchema.exactOptional(),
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
