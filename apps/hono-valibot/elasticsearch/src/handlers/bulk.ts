import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesDurationSchema,
  TypesFieldSchema,
  TypesRefreshSchema,
  TypesWaitForActiveShardOptionsSchema,
  GlobalBulkOperationContainerSchema,
  GlobalBulkUpdateActionSchema,
} from '../components'

export const bulkHandler = new Hono()
  .put(
    '/_bulk',
    sValidator(
      'query',
      v.object({
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        list_executed_pipelines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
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
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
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
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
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
      v.array(
        v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_bulk',
    sValidator(
      'query',
      v.object({
        include_source_on_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        list_executed_pipelines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(
          v.pipe(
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
            v.description(
              'Only to be used in query and path parameters, as the array form is actually a csv',
            ),
          ),
        ),
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.union([
                TypesFieldSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TypesFieldSchema),
                ),
              ]),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        _source_includes: v.optional(
          v.union([
            TypesFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesFieldSchema),
            ),
          ]),
        ),
        timeout: v.optional(TypesDurationSchema, '1m'),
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
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        require_data_stream: v.optional(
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
      v.array(
        v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
