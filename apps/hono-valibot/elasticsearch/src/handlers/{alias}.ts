import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ alias: TypesIndexAliasSchema })),
    sValidator(
      'query',
      v.object({
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        lazy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description(
              'Aliases for the target index.\nData streams do not support this parameter.',
            ),
          ),
          conditions: v.pipe(
            IndicesRolloverRolloverConditionsSchema,
            v.description(
              'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
            ),
          ),
          mappings: v.pipe(
            TypesMappingTypeMappingSchema,
            v.description(
              'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
            ),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Configuration options for the index.\nData streams do not support this parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:alias/_rollover/:new_index',
    sValidator(
      'param',
      v.object({ alias: TypesIndexAliasSchema, new_index: TypesIndexNameSchema }),
    ),
    sValidator(
      'query',
      v.object({
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            TypesWaitForActiveShardOptionsSchema,
          ]),
          '1',
        ),
        lazy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          aliases: v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description(
              'Aliases for the target index.\nData streams do not support this parameter.',
            ),
          ),
          conditions: v.pipe(
            IndicesRolloverRolloverConditionsSchema,
            v.description(
              'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
            ),
          ),
          mappings: v.pipe(
            TypesMappingTypeMappingSchema,
            v.description(
              'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
            ),
          ),
          settings: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Configuration options for the index.\nData streams do not support this parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
