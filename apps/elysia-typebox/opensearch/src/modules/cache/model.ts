import { t, type UnwrapSchema } from 'elysia'

export const CacheModel = {
  indicesClearCache0Query: t.Object({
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
    fielddata: t.Optional(t.Boolean()),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    file: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean()),
    index: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
      }),
    ),
    query: t.Optional(t.Boolean()),
    request: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesClearCache1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesClearCache1Query: t.Object({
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
    fielddata: t.Optional(t.Boolean()),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    file: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean()),
    index: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
      }),
    ),
    query: t.Optional(t.Boolean()),
    request: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
} as const

export type CacheModel = { [k in keyof typeof CacheModel]: UnwrapSchema<(typeof CacheModel)[k]> }
