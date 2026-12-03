import { t, type UnwrapSchema } from 'elysia'
import { CommonShardsOperationResponseBaseSchema } from '../../components/schemas'

export const ForcemergeModel = {
  indicesForcemerge0Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    flush: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean()),
    max_num_segments: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    only_expunge_deletes: t.Optional(t.Boolean()),
    primary_only: t.Optional(
      t.Boolean({
        description:
          'Specify whether the operation should only perform on primary shards. Defaults to false.',
        default: false,
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesForcemerge0Response200: t.Intersect([
    CommonShardsOperationResponseBaseSchema,
    t.Object({
      task: t.Optional(
        t.String({
          description:
            'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
        }),
      ),
    }),
  ]),
  indicesForcemerge1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesForcemerge1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    flush: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean()),
    max_num_segments: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    only_expunge_deletes: t.Optional(t.Boolean()),
    primary_only: t.Optional(
      t.Boolean({
        description:
          'Specify whether the operation should only perform on primary shards. Defaults to false.',
        default: false,
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesForcemerge1Response200: t.Intersect([
    CommonShardsOperationResponseBaseSchema,
    t.Object({
      task: t.Optional(
        t.String({
          description:
            'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
        }),
      ),
    }),
  ]),
} as const

export type ForcemergeModel = {
  [k in keyof typeof ForcemergeModel]: UnwrapSchema<(typeof ForcemergeModel)[k]>
}
