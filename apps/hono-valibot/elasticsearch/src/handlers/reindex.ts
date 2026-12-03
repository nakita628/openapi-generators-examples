import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesScriptSchema,
  TypesWaitForActiveShardOptionsSchema,
  TypesTaskIdSchema,
  TypesConflictsSchema,
  TypesSlicesCalculationSchema,
  GlobalReindexDestinationSchema,
  GlobalReindexSourceSchema,
  TasksTypesGroupBySchema,
} from '../components'

export const reindexHandler = new Hono()
  .post(
    '/_reindex/:task_id/_cancel',
    sValidator('param', v.object({ task_id: TypesTaskIdSchema })),
    sValidator(
      'query',
      v.object({
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex/:task_id',
    sValidator('param', v.object({ task_id: TypesTaskIdSchema })),
    sValidator(
      'query',
      v.object({
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex',
    sValidator(
      'query',
      v.object({
        detailed: v.optional(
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
  .post(
    '/_reindex',
    sValidator(
      'query',
      v.object({
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        requests_per_second: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
        scroll: v.optional(TypesDurationSchema, '5m'),
        slices: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TypesSlicesCalculationSchema,
            ]),
            v.description('Slices configuration used to parallelize a process.'),
          ),
          '1',
        ),
        max_docs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        require_alias: v.optional(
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
      v.object({
        conflicts: v.pipe(
          v.optional(TypesConflictsSchema, 'abort'),
          v.description('Indicates whether to continue reindexing even when there are conflicts.'),
        ),
        dest: v.pipe(
          GlobalReindexDestinationSchema,
          v.description('The destination you are copying to.'),
        ),
        max_docs: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of documents to reindex.\nBy default, all documents are reindexed.\nIf it is a value less then or equal to `scroll_size`, a scroll will not be used to retrieve the results for the operation.\n\nIf `conflicts` is set to `proceed`, the reindex operation could attempt to reindex more documents from the source than `max_docs` until it has successfully indexed `max_docs` documents into the target or it has gone through every document in the source query.',
            ),
          ),
        ),
        script: v.optional(
          v.pipe(
            TypesScriptSchema,
            v.description(
              'The script to run to update the document source or metadata when reindexing.',
            ),
          ),
        ),
        source: v.pipe(
          GlobalReindexSourceSchema,
          v.description('The source you are copying from.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    sValidator('param', v.object({ task_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        requests_per_second: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        group_by: v.optional(TasksTypesGroupBySchema, 'nodes'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
