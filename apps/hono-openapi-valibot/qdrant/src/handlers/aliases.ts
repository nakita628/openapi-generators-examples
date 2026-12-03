import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
                result: v.optional(CollectionsAliasesResponseSchema),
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
