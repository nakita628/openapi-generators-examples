import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorResponseSchema,
  ClusterStatusSchema,
  UsageSchema,
  DistributedTelemetryDataSchema,
} from '../components'

export const clusterHandler = new Hono()
  .get(
    '/cluster',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Get cluster status info',
      description: 'Get information about the current state and composition of the cluster',
      operationId: 'cluster_status',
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
                  result: ClusterStatusSchema.exactOptional(),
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
  .get(
    '/cluster/telemetry',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Collect cluster telemetry data',
      description:
        'Get telemetry data, from the point of view of the cluster. This includes peers info, collections info, shard transfers, and resharding status',
      operationId: 'cluster_telemetry',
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
                  result: DistributedTelemetryDataSchema.exactOptional(),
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
      z.object({
        details_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(60)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/recover',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Tries to recover current peer Raft state.',
      operationId: 'recover_current_peer',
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
  .delete(
    '/cluster/peer/:peer_id',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Remove peer from the cluster',
      description:
        'Tries to remove peer from the cluster. Will return an error if peer has shards on it.',
      operationId: 'remove_peer',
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
    validator(
      'param',
      z.object({
        peer_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
