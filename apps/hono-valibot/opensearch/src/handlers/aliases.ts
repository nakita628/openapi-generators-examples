import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CommonDurationSchema,
  CommonNameSchema,
  CommonRoutingSchema,
  CommonQueryDslQueryContainerSchema,
  IndicesUpdateAliasesActionSchema,
} from '../components'

export const aliasesHandler = new Hono()
  .post(
    '/_aliases',
    sValidator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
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
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            actions: v.pipe(
              v.array(IndicesUpdateAliasesActionSchema),
              v.description('Actions to perform.'),
            ),
          }),
        ),
        v.description('The definition of `actions` to perform'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_aliases/:name',
    sValidator('param', v.object({ name: CommonNameSchema })),
    sValidator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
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
    sValidator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_aliases/:name',
    sValidator('param', v.object({ name: CommonNameSchema })),
    sValidator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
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
    sValidator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
