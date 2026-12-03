import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CommonConflictsSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonScriptSchema,
  CommonSlicesCalculationSchema,
  CoreReindexDestinationSchema,
  CoreReindexSourceSchema,
  ReindexRethrottle200Response,
  Reindex200Response,
} from '../components'

export const reindexHandler = new Hono()
  .post(
    '/_reindex',
    describeRoute({
      operationId: 'reindex.0',
      description:
        'Allows to copy documents from one index to another, optionally filtering the source\ndocuments by a query, changing the destination index settings, or fetching the\ndocuments from a remote cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/reindex-data/' },
      responses: { '200': Reindex200Response },
    }),
    validator(
      'query',
      v.object({
        max_docs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Maximum number of documents to process. By default, all documents.'),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        requests_per_second: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scroll: v.optional(CommonDurationSchema),
        slices: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description('The number of slices to use.'),
              ),
              v.pipe(
                CommonSlicesCalculationSchema,
                v.description('The method to calculate the number of slices.'),
              ),
            ]),
            v.description('The slice configuration used to parallelize a process.'),
          ),
        ),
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
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
        v.object({
          conflicts: v.optional(CommonConflictsSchema),
          dest: CoreReindexDestinationSchema,
          max_docs: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The maximum number of documents to reindex.'),
            ),
          ),
          script: v.optional(CommonScriptSchema),
          size: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          source: CoreReindexSourceSchema,
        }),
        v.description(
          'The search definition using the Query DSL and the prototype for the index request.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    describeRoute({
      operationId: 'reindex_rethrottle.0',
      description: 'Changes the number of requests per second for a particular reindex operation.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ReindexRethrottle200Response },
    }),
    validator('param', v.object({ task_id: CommonIdSchema })),
    validator(
      'query',
      v.object({
        requests_per_second: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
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
    (c) => { throw new Error('Not implemented') },
  )
