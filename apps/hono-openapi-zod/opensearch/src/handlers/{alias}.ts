import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIndexAliasSchema,
  CommonIndexNameSchema,
  CommonMappingTypeMappingSchema,
  IndicesCommonAliasSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesRollover200Response,
} from '../components'

export const aliasHandler2 = new Hono()
  .post(
    '/:alias/_rollover',
    describeRoute({
      operationId: 'indices.rollover.0',
      description:
        'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/dashboards/im-dashboards/rollover/',
      },
      responses: { '200': IndicesRollover200Response },
    }),
    validator('param', z.object({ alias: CommonIndexAliasSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({
              description:
                'Aliases for the target index.\nData streams do not support this parameter.',
            })
            .exactOptional(),
          conditions: IndicesRolloverRolloverConditionsSchema.exactOptional(),
          mappings: CommonMappingTypeMappingSchema.exactOptional(),
          settings: z
            .any()
            .meta({
              description:
                'Configuration options for the index.\nData streams do not support this parameter.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The conditions that needs to be met for executing rollover' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:alias/_rollover/:new_index',
    describeRoute({
      operationId: 'indices.rollover.1',
      description:
        'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/dashboards/im-dashboards/rollover/',
      },
      responses: { '200': IndicesRollover200Response },
    }),
    validator(
      'param',
      z.object({ alias: CommonIndexAliasSchema, new_index: CommonIndexNameSchema }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({
              description:
                'Aliases for the target index.\nData streams do not support this parameter.',
            })
            .exactOptional(),
          conditions: IndicesRolloverRolloverConditionsSchema.exactOptional(),
          mappings: CommonMappingTypeMappingSchema.exactOptional(),
          settings: z
            .any()
            .meta({
              description:
                'Configuration options for the index.\nData streams do not support this parameter.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The conditions that needs to be met for executing rollover' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
