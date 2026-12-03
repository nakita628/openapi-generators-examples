import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                  result: v.optional(QuotaStatusSchema),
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
    validator(
      'query',
      v.object({
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', QuotaConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
