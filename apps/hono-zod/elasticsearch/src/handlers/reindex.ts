import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIdSchema,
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
    sValidator('param', z.object({ task_id: TypesTaskIdSchema })),
    sValidator(
      'query',
      z.object({ wait_for_completion: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex/:task_id',
    sValidator('param', z.object({ task_id: TypesTaskIdSchema })),
    sValidator(
      'query',
      z.object({
        wait_for_completion: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex',
    sValidator('query', z.object({ detailed: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_reindex',
    sValidator(
      'query',
      z.object({
        refresh: z.stringbool().default(false).exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(-1)
          .exactOptional(),
        scroll: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5m')
          .exactOptional(),
        slices: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            TypesSlicesCalculationSchema,
          ])
          .meta({ description: 'Slices configuration used to parallelize a process.' })
          .default('1')
          .exactOptional(),
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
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
          .default('1m')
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
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        conflicts: TypesConflictsSchema.default('abort')
          .meta({
            description: 'Indicates whether to continue reindexing even when there are conflicts.',
          })
          .exactOptional(),
        dest: GlobalReindexDestinationSchema.meta({
          description: 'The destination you are copying to.',
        }),
        max_docs: z
          .number()
          .meta({
            description:
              'The maximum number of documents to reindex.\nBy default, all documents are reindexed.\nIf it is a value less then or equal to `scroll_size`, a scroll will not be used to retrieve the results for the operation.\n\nIf `conflicts` is set to `proceed`, the reindex operation could attempt to reindex more documents from the source than `max_docs` until it has successfully indexed `max_docs` documents into the target or it has gone through every document in the source query.',
          })
          .exactOptional(),
        script: TypesScriptSchema.meta({
          description:
            'The script to run to update the document source or metadata when reindexing.',
        }).exactOptional(),
        source: GlobalReindexSourceSchema.meta({ description: 'The source you are copying from.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    sValidator('param', z.object({ task_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        requests_per_second: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        group_by: TasksTypesGroupBySchema.default('nodes').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
