import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorResponseSchema,
  QuotaConfigSchema,
  UsageSchema,
  QuotaStatusSchema,
} from '../components'

export const quotasHandler = new Hono()
  .get(
    '/quotas',
    describeRoute({
      tags: ['Quotas'],
      summary: 'Get global quotas',
      description:
        'Get the cluster-wide resource quota configuration, together with the current utilization it is measured against.\nThe configuration is the same on every peer, but the reported utilization is for the node serving this request only -\nmemory and disk are node-local, so query each peer to see where the whole cluster stands.\n',
      operationId: 'get_quotas',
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
                  result: QuotaStatusSchema.exactOptional(),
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
  .put(
    '/quotas',
    describeRoute({
      tags: ['Quotas'],
      summary: 'Set global quotas',
      description:
        'Replace the cluster-wide resource quota configuration. The new configuration is propagated to every peer through consensus and persisted, so it survives restarts',
      operationId: 'update_quotas',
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
    validator('query', z.object({ wait: z.stringbool().default(false).exactOptional() })),
    validator('json', QuotaConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
