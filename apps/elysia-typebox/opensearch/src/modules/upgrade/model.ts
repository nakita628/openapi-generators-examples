import { t, type UnwrapSchema } from 'elysia'
import {
  CommonShardsOperationResponseBaseSchema,
  IndicesCommonUpgradeVersionStatusSchema,
} from '../../components/schemas'

export const UpgradeModel = {
  indicesGetUpgrade0Query: t.Object({
    allow_no_indices: t.Optional(
      t.Boolean({
        description:
          'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
      }),
    ),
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
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesUpgrade0Query: t.Object({
    allow_no_indices: t.Optional(
      t.Boolean({
        description:
          'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
      }),
    ),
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
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
      }),
    ),
    only_ancient_segments: t.Optional(
      t.Boolean({
        description:
          'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
      }),
    ),
    wait_for_completion: t.Optional(
      t.Boolean({
        description: 'Should this request wait until the operation has completed before returning.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesUpgrade0Response200: t.Intersect([
    CommonShardsOperationResponseBaseSchema,
    t.Object({
      upgraded_indices: t.Optional(t.Record(t.String(), IndicesCommonUpgradeVersionStatusSchema)),
    }),
  ]),
  indicesGetUpgrade1Params: t.Object({
    alias: t.Array(t.String(), {
      description:
        'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
    }),
  }),
  indicesGetUpgrade1Query: t.Object({
    allow_no_indices: t.Optional(
      t.Boolean({
        description:
          'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
      }),
    ),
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
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesUpgrade1Params: t.Object({
    alias: t.Array(t.String(), {
      description:
        'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
    }),
  }),
  indicesUpgrade1Query: t.Object({
    allow_no_indices: t.Optional(
      t.Boolean({
        description:
          'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
      }),
    ),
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
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
      }),
    ),
    only_ancient_segments: t.Optional(
      t.Boolean({
        description:
          'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
      }),
    ),
    wait_for_completion: t.Optional(
      t.Boolean({
        description: 'Should this request wait until the operation has completed before returning.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesUpgrade1Response200: t.Intersect([
    CommonShardsOperationResponseBaseSchema,
    t.Object({
      upgraded_indices: t.Optional(t.Record(t.String(), IndicesCommonUpgradeVersionStatusSchema)),
    }),
  ]),
} as const

export type UpgradeModel = {
  [k in keyof typeof UpgradeModel]: UnwrapSchema<(typeof UpgradeModel)[k]>
}
