import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ alias: CommonIndexAliasSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description(
                'Aliases for the target index.\nData streams do not support this parameter.',
              ),
            ),
            conditions: IndicesRolloverRolloverConditionsSchema,
            mappings: CommonMappingTypeMappingSchema,
            settings: v.pipe(
              v.any(),
              v.description(
                'Configuration options for the index.\nData streams do not support this parameter.',
              ),
            ),
          }),
        ),
        v.description('The conditions that needs to be met for executing rollover'),
      ),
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
      v.object({ alias: CommonIndexAliasSchema, new_index: CommonIndexNameSchema }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description(
                'Aliases for the target index.\nData streams do not support this parameter.',
              ),
            ),
            conditions: IndicesRolloverRolloverConditionsSchema,
            mappings: CommonMappingTypeMappingSchema,
            settings: v.pipe(
              v.any(),
              v.description(
                'Configuration options for the index.\nData streams do not support this parameter.',
              ),
            ),
          }),
        ),
        v.description('The conditions that needs to be met for executing rollover'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
