import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIndexNameSchema,
  TypesWaitForActiveShardOptionsSchema,
  TypesMappingTypeMappingSchema,
  IndicesTypesAliasSchema,
  TypesIndexAliasSchema,
  IndicesRolloverRolloverConditionsSchema,
} from '../components'

export const aliasHandler2 = new Hono()
  .post(
    '/:alias/_rollover',
    sValidator('param', z.object({ alias: TypesIndexAliasSchema })),
    sValidator(
      'query',
      z.object({
        dry_run: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        lazy: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.meta({
          description:
            'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        }).exactOptional(),
        mappings: TypesMappingTypeMappingSchema.meta({
          description:
            'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        }).exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:alias/_rollover/:new_index',
    sValidator(
      'param',
      z.object({ alias: TypesIndexAliasSchema, new_index: TypesIndexNameSchema }),
    ),
    sValidator(
      'query',
      z.object({
        dry_run: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ])
          .default('1')
          .exactOptional(),
        lazy: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.meta({
          description:
            'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        }).exactOptional(),
        mappings: TypesMappingTypeMappingSchema.meta({
          description:
            'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        }).exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
