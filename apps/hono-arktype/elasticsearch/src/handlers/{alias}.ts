import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesDurationSchema,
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
    sValidator('param', type({ alias: TypesIndexAliasSchema })),
    sValidator(
      'query',
      type({
        'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            TypesWaitForActiveShardOptionsSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'lazy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the target index.\nData streams do not support this parameter.',
        ),
        'conditions?': IndicesRolloverRolloverConditionsSchema.describe(
          'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        ),
        'mappings?': TypesMappingTypeMappingSchema.describe(
          'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the index.\nData streams do not support this parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:alias/_rollover/:new_index',
    sValidator('param', type({ alias: TypesIndexAliasSchema, new_index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            TypesWaitForActiveShardOptionsSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'lazy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the target index.\nData streams do not support this parameter.',
        ),
        'conditions?': IndicesRolloverRolloverConditionsSchema.describe(
          'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        ),
        'mappings?': TypesMappingTypeMappingSchema.describe(
          'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the index.\nData streams do not support this parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
