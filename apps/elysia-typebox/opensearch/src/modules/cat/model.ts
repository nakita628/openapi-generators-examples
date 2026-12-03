import { t, type UnwrapSchema } from 'elysia'
import {
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatClusterManagerClusterManagerRecordSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentReplicationSegmentReplicationRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
} from '../../components/schemas'

export const CatModel = {
  catHelp0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catAliases0Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Whether to return information from the local node only instead of from the cluster manager node.',
        default: false,
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catAliases0Response200: t.Array(CatAliasesAliasesRecordSchema),
  catAliases1Params: t.Object({
    name: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
  }),
  catAliases1Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Whether to return information from the local node only instead of from the cluster manager node.',
        default: false,
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catAliases1Response200: t.Array(CatAliasesAliasesRecordSchema),
  catAllocation0Query: t.Object({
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
      t.String({
        description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from cluster-manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catAllocation0Response200: t.Array(CatAllocationAllocationRecordSchema),
  catAllocation1Params: t.Object({
    node_id: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  catAllocation1Query: t.Object({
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
      t.String({
        description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from cluster-manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catAllocation1Response200: t.Array(CatAllocationAllocationRecordSchema),
  catClusterManager0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catClusterManager0Response200: t.Array(CatClusterManagerClusterManagerRecordSchema),
  catCount0Query: t.Object({
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catCount0Response200: t.Array(CatCountCountRecordSchema),
  catCount1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  catCount1Query: t.Object({
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catCount1Response200: t.Array(CatCountCountRecordSchema),
  catFielddata0Query: t.Object({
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
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catFielddata0Response200: t.Array(CatFielddataFielddataRecordSchema),
  catFielddata1Params: t.Object({
    fields: t.Union(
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
  }),
  catFielddata1Query: t.Object({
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
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catFielddata1Response200: t.Array(CatFielddataFielddataRecordSchema),
  catHealth0Query: t.Object({
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
    ts: t.Optional(t.Boolean({ default: true })),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catHealth0Response200: t.Array(CatHealthHealthRecordSchema),
  catIndices0Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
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
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    pri: t.Optional(t.Boolean({ default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catIndices0Response200: t.Array(CatIndicesIndicesRecordSchema),
  catIndices1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  catIndices1Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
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
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    pri: t.Optional(t.Boolean({ default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catIndices1Response200: t.Array(CatIndicesIndicesRecordSchema),
  catMaster0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catMaster0Response200: t.Array(CatMasterMasterRecordSchema),
  catNodeattrs0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catNodeattrs0Response200: t.Array(CatNodeattrsNodeAttributesRecordSchema),
  catNodes0Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    full_id: t.Optional(
      t.Union([t.Boolean(), t.String()], {
        description:
          'Certain APIs may return values, including numbers such as epoch timestamps, as strings. This setting captures\nthis behavior while keeping the semantics of the field type.\n\nDepending on the target language, code generators can keep the union or remove it and leniently parse\nstrings to the target type.',
        default: false,
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catNodes0Response200: t.Array(CatNodesNodesRecordSchema),
  catPendingTasks0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catPendingTasks0Response200: t.Array(CatPendingTasksPendingTasksRecordSchema),
  catPitSegments0Query: t.Object({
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
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catPitSegments0Body: t.Object({ pit_id: t.Array(t.String()) }),
  catPitSegments0Response200: t.Array(CatSegmentsSegmentsRecordSchema),
  catAllPitSegments0Query: t.Object({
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
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catAllPitSegments0Response200: t.Array(CatSegmentsSegmentsRecordSchema),
  catPlugins0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catPlugins0Response200: t.Array(CatPluginsPluginsRecordSchema),
  catRecovery0Query: t.Object({
    active_only: t.Optional(t.Boolean({ default: false })),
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
    detailed: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    index: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catRecovery0Response200: t.Array(CatRecoveryRecoveryRecordSchema),
  catRecovery1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  catRecovery1Query: t.Object({
    active_only: t.Optional(t.Boolean({ default: false })),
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
    detailed: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    index: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catRecovery1Response200: t.Array(CatRecoveryRecoveryRecordSchema),
  catRepositories0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catRepositories0Response200: t.Array(CatRepositoriesRepositoriesRecordSchema),
  catSegmentReplication0Query: t.Object({
    active_only: t.Optional(
      t.Boolean({
        description: 'When `true`, the response only includes ongoing segment replication events.',
        default: false,
      }),
    ),
    allow_no_indices: t.Optional(
      t.Boolean({
        description:
          'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
      }),
    ),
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
    completed_only: t.Optional(
      t.Boolean({
        description:
          'When `true`, the response only includes the last-completed segment replication events.',
        default: false,
      }),
    ),
    detailed: t.Optional(
      t.Boolean({
        description:
          'When `true`, the response includes additional metrics for each stage of a segment replication event.',
        default: false,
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    ignore_throttled: t.Optional(
      t.Boolean({
        description:
          'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
      }),
    ),
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'Whether the specified concrete indexes should be ignored when missing or closed.',
      }),
    ),
    index: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    shards: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of shards to display.' }),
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
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catSegmentReplication0Response200: t.Array(CatSegmentReplicationSegmentReplicationRecordSchema),
  catSegmentReplication1Params: t.Object({
    index: t.Array(t.String(), {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  catSegmentReplication1Query: t.Object({
    active_only: t.Optional(
      t.Boolean({
        description: 'When `true`, the response only includes ongoing segment replication events.',
        default: false,
      }),
    ),
    allow_no_indices: t.Optional(
      t.Boolean({
        description:
          'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
      }),
    ),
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
    completed_only: t.Optional(
      t.Boolean({
        description:
          'When `true`, the response only includes the last-completed segment replication events.',
        default: false,
      }),
    ),
    detailed: t.Optional(
      t.Boolean({
        description:
          'When `true`, the response includes additional metrics for each stage of a segment replication event.',
        default: false,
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    ignore_throttled: t.Optional(
      t.Boolean({
        description:
          'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
      }),
    ),
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'Whether the specified concrete indexes should be ignored when missing or closed.',
      }),
    ),
    index: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    shards: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of shards to display.' }),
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
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catSegmentReplication1Response200: t.Array(CatSegmentReplicationSegmentReplicationRecordSchema),
  catSegments0Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catSegments0Response200: t.Array(CatSegmentsSegmentsRecordSchema),
  catSegments1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  catSegments1Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catSegments1Response200: t.Array(CatSegmentsSegmentsRecordSchema),
  catShards0Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catShards0Response200: t.Array(CatShardsShardsRecordSchema),
  catShards1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  catShards1Query: t.Object({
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
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catShards1Response200: t.Array(CatShardsShardsRecordSchema),
  catSnapshots0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    repository: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catSnapshots0Response200: t.Array(CatSnapshotsSnapshotsRecordSchema),
  catSnapshots1Params: t.Object({
    repository: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
  }),
  catSnapshots1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    repository: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catSnapshots1Response200: t.Array(CatSnapshotsSnapshotsRecordSchema),
  catTasks0Query: t.Object({
    actions: t.Optional(t.Array(t.String())),
    detailed: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    nodes: t.Optional(
      t.Array(t.String(), {
        description:
          "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
      }),
    ),
    parent_task_id: t.Optional(t.String()),
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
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
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catTasks0Response200: t.Array(CatTasksTasksRecordSchema),
  catTemplates0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catTemplates0Response200: t.Array(CatTemplatesTemplatesRecordSchema),
  catTemplates1Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  catTemplates1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catTemplates1Response200: t.Array(CatTemplatesTemplatesRecordSchema),
  catThreadPool0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The multiplier in which to display values.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catThreadPool0Response200: t.Array(CatThreadPoolThreadPoolRecordSchema),
  catThreadPool1Params: t.Object({
    thread_pool_patterns: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
  }),
  catThreadPool1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
      }),
    ),
    h: t.Optional(
      t.Array(t.String(), { description: 'A comma-separated list of column names to display.' }),
    ),
    help: t.Optional(t.Boolean({ description: 'Returns help information.', default: false })),
    local: t.Optional(
      t.Boolean({
        description:
          'Returns local information but does not retrieve the state from the cluster manager node.',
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
    s: t.Optional(
      t.Array(t.String(), {
        description: 'A comma-separated list of column names or column aliases to sort by.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The multiplier in which to display values.',
      }),
    ),
    v: t.Optional(
      t.Boolean({
        description: 'Enables verbose mode, which displays column headers.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  catThreadPool1Response200: t.Array(CatThreadPoolThreadPoolRecordSchema),
} as const

export type CatModel = { [k in keyof typeof CatModel]: UnwrapSchema<(typeof CatModel)[k]> }
