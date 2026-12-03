import { t, type UnwrapSchema } from 'elysia'
import {
  CatIndicesIndicesRecordSchema,
  CatShardsShardsRecordSchema,
} from '../../components/schemas'

export const ListModel = {
  listHelp0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  listIndices0Query: t.Object({
    bytes: t.Optional(
      t.Union([
        t.Literal('b', { title: 'bytes' }),
        t.UnionEnum(['kb', 'k'], { title: 'kilo_bytes', default: undefined }),
        t.UnionEnum(['mb', 'm'], { title: 'mega_bytes', default: undefined }),
        t.UnionEnum(['gb', 'g'], { title: 'giga_bytes', default: undefined }),
        t.UnionEnum(['tb', 't'], { title: 'tera_bytes', default: undefined }),
        t.UnionEnum(['pb', 'p'], { title: 'peta_bytes', default: undefined }),
      ]),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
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
    format: t.Optional(
      t.String({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    health: t.Optional(
      t.Union([
        t.UnionEnum(['green', 'GREEN'], {
          description: 'All shards are assigned.',
          default: undefined,
        }),
        t.UnionEnum(['yellow', 'YELLOW'], {
          description:
            'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
          default: undefined,
        }),
        t.UnionEnum(['red', 'RED'], {
          description:
            'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
          default: undefined,
        }),
      ]),
    ),
    help: t.Optional(t.Boolean({ description: 'Return help information.', default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Return local information, do not retrieve the state from cluster-manager node.',
        default: false,
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    next_token: t.Optional(
      t.Union([t.String({ description: 'Token to retrieve next page of indexes.' }), t.Null()]),
    ),
    pri: t.Optional(t.Boolean({ default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'The direction of the sort order.',
        default: undefined,
      }),
    ),
    time: t.Optional(
      t.Union(
        [
          t.Literal('nanos', { title: 'nanoseconds' }),
          t.Literal('micros', { title: 'microseconds' }),
          t.Literal('ms', { title: 'milliseconds' }),
          t.Literal('s', { title: 'seconds' }),
          t.Literal('m', { title: 'minutes' }),
          t.Literal('h', { title: 'hours' }),
          t.Literal('d', { title: 'days' }),
        ],
        {
          description:
            'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
        },
      ),
    ),
    v: t.Optional(
      t.Boolean({ description: 'Verbose mode. Display column headers.', default: false }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  listIndices0Response200: t.Object({
    next_token: t.Optional(t.Union([t.String(), t.Null()])),
    indices: t.Optional(t.Array(CatIndicesIndicesRecordSchema)),
  }),
  listIndices1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  listIndices1Query: t.Object({
    bytes: t.Optional(
      t.Union([
        t.Literal('b', { title: 'bytes' }),
        t.UnionEnum(['kb', 'k'], { title: 'kilo_bytes', default: undefined }),
        t.UnionEnum(['mb', 'm'], { title: 'mega_bytes', default: undefined }),
        t.UnionEnum(['gb', 'g'], { title: 'giga_bytes', default: undefined }),
        t.UnionEnum(['tb', 't'], { title: 'tera_bytes', default: undefined }),
        t.UnionEnum(['pb', 'p'], { title: 'peta_bytes', default: undefined }),
      ]),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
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
    format: t.Optional(
      t.String({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    health: t.Optional(
      t.Union([
        t.UnionEnum(['green', 'GREEN'], {
          description: 'All shards are assigned.',
          default: undefined,
        }),
        t.UnionEnum(['yellow', 'YELLOW'], {
          description:
            'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
          default: undefined,
        }),
        t.UnionEnum(['red', 'RED'], {
          description:
            'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
          default: undefined,
        }),
      ]),
    ),
    help: t.Optional(t.Boolean({ description: 'Return help information.', default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Return local information, do not retrieve the state from cluster-manager node.',
        default: false,
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    next_token: t.Optional(
      t.Union([t.String({ description: 'Token to retrieve next page of indexes.' }), t.Null()]),
    ),
    pri: t.Optional(t.Boolean({ default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'The direction of the sort order.',
        default: undefined,
      }),
    ),
    time: t.Optional(
      t.Union(
        [
          t.Literal('nanos', { title: 'nanoseconds' }),
          t.Literal('micros', { title: 'microseconds' }),
          t.Literal('ms', { title: 'milliseconds' }),
          t.Literal('s', { title: 'seconds' }),
          t.Literal('m', { title: 'minutes' }),
          t.Literal('h', { title: 'hours' }),
          t.Literal('d', { title: 'days' }),
        ],
        {
          description:
            'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
        },
      ),
    ),
    v: t.Optional(
      t.Boolean({ description: 'Verbose mode. Display column headers.', default: false }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  listIndices1Response200: t.Object({
    next_token: t.Optional(t.Union([t.String(), t.Null()])),
    indices: t.Optional(t.Array(CatIndicesIndicesRecordSchema)),
  }),
  listShards0Query: t.Object({
    bytes: t.Optional(
      t.Union([
        t.Literal('b', { title: 'bytes' }),
        t.UnionEnum(['kb', 'k'], { title: 'kilo_bytes', default: undefined }),
        t.UnionEnum(['mb', 'm'], { title: 'mega_bytes', default: undefined }),
        t.UnionEnum(['gb', 'g'], { title: 'giga_bytes', default: undefined }),
        t.UnionEnum(['tb', 't'], { title: 'tera_bytes', default: undefined }),
        t.UnionEnum(['pb', 'p'], { title: 'peta_bytes', default: undefined }),
      ]),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Return help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Return local information, do not retrieve the state from cluster-manager node.',
        default: false,
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    next_token: t.Optional(
      t.Union([t.String({ description: 'Token to retrieve next page of shards.' }), t.Null()]),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'The direction of the sort order.',
        default: undefined,
      }),
    ),
    time: t.Optional(
      t.Union(
        [
          t.Literal('nanos', { title: 'nanoseconds' }),
          t.Literal('micros', { title: 'microseconds' }),
          t.Literal('ms', { title: 'milliseconds' }),
          t.Literal('s', { title: 'seconds' }),
          t.Literal('m', { title: 'minutes' }),
          t.Literal('h', { title: 'hours' }),
          t.Literal('d', { title: 'days' }),
        ],
        {
          description:
            'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
        },
      ),
    ),
    v: t.Optional(
      t.Boolean({ description: 'Verbose mode. Display column headers.', default: false }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  listShards0Response200: t.Object({
    next_token: t.Optional(t.Union([t.String(), t.Null()])),
    shards: t.Optional(t.Array(CatShardsShardsRecordSchema)),
  }),
  listShards1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  listShards1Query: t.Object({
    bytes: t.Optional(
      t.Union([
        t.Literal('b', { title: 'bytes' }),
        t.UnionEnum(['kb', 'k'], { title: 'kilo_bytes', default: undefined }),
        t.UnionEnum(['mb', 'm'], { title: 'mega_bytes', default: undefined }),
        t.UnionEnum(['gb', 'g'], { title: 'giga_bytes', default: undefined }),
        t.UnionEnum(['tb', 't'], { title: 'tera_bytes', default: undefined }),
        t.UnionEnum(['pb', 'p'], { title: 'peta_bytes', default: undefined }),
      ]),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Return help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Return local information, do not retrieve the state from cluster-manager node.',
        default: false,
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    next_token: t.Optional(
      t.Union([t.String({ description: 'Token to retrieve next page of shards.' }), t.Null()]),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'The direction of the sort order.',
        default: undefined,
      }),
    ),
    time: t.Optional(
      t.Union(
        [
          t.Literal('nanos', { title: 'nanoseconds' }),
          t.Literal('micros', { title: 'microseconds' }),
          t.Literal('ms', { title: 'milliseconds' }),
          t.Literal('s', { title: 'seconds' }),
          t.Literal('m', { title: 'minutes' }),
          t.Literal('h', { title: 'hours' }),
          t.Literal('d', { title: 'days' }),
        ],
        {
          description:
            'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
        },
      ),
    ),
    v: t.Optional(
      t.Boolean({ description: 'Verbose mode. Display column headers.', default: false }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  listShards1Response200: t.Object({
    next_token: t.Optional(t.Union([t.String(), t.Null()])),
    shards: t.Optional(t.Array(CatShardsShardsRecordSchema)),
  }),
} as const

export type ListModel = { [k in keyof typeof ListModel]: UnwrapSchema<(typeof ListModel)[k]> }
