import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                  result: v.optional(ClusterStatusSchema),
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
                  result: v.optional(DistributedTelemetryDataSchema),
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
        details_level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        timeout: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '60',
          ),
          v.metadata({ default: 60 }),
        ),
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
      'param',
      v.object({
        peer_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
