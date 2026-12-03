import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AclkStateSchema,
  AgentsSchema,
  AlarmLogEntrySchema,
  AlarmVariablesSchema,
  AlarmsSchema,
  AlarmsValuesSchema,
  ApiSchema,
  BearerProtectionValueSchema,
  ChartSchema,
  ChartSummarySchema,
  ClaimResponseSchema,
  ConfigDefaultResponseSchema,
  ConfigSchemaSchema,
  ConfigTreeSchema,
  ContextSchema,
  ContextSummarySchema,
  Contexts2Schema,
  DataJsonFormats1Schema,
  DataJsonFormats2Schema,
  InfoSchema,
  Jsonwrap1Schema,
  Jsonwrap2Schema,
  MetricCorrelationsSchema,
  NodeFullSchema,
  VersionsSchema,
  Weights2Schema,
  WeightsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2Nodes: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      }),
    )
    .output(
      type({
        'api?': ApiSchema,
        'agents?': AgentsSchema,
        'versions?': VersionsSchema,
        'nodes?': type(NodeFullSchema).array(),
      }).describe('`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Nodes: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      }),
    )
    .output(
      type({
        'api?': ApiSchema,
        'agents?': AgentsSchema,
        'versions?': VersionsSchema,
        'nodes?': type(NodeFullSchema).array(),
      }).describe('`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Contexts: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Contexts: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Q: t.procedure
    .input(
      type({
        q: 'string',
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Q: t.procedure
    .input(
      type({
        q: 'string',
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      }),
    )
    .output(Contexts2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Info: t.procedure.output(InfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Charts: t.procedure.output(ChartSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Chart: t.procedure
    .input(type({ 'chart?': 'string' }))
    .output(ChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Contexts: t.procedure
    .input(
      type({
        'dimensions?': 'string',
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'options?': type(
          "'full' | 'all' | 'charts' | 'dimensions' | 'labels' | 'uuids' | 'queue' | 'flags' | 'deleted' | 'deepscan' | 'rfc3339'",
        ).array(),
        'after?': 'number.integer',
        'before?': 'number.integer',
      }),
    )
    .output(ContextSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Context: t.procedure
    .input(
      type({
        'context?': 'string',
        'dimensions?': 'string',
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'options?': type(
          "'full' | 'all' | 'charts' | 'dimensions' | 'labels' | 'uuids' | 'queue' | 'flags' | 'deleted' | 'deepscan' | 'rfc3339'",
        ).array(),
        'after?': 'number.integer',
        'before?': 'number.integer',
      }),
    )
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Context: t.procedure
    .input(
      type({
        context: 'string',
        'dimensions?': 'string',
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'options?': 'string',
        'after?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'before?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure
    .input(
      type({
        'action?': "'tree' | 'schema' | 'get' | 'enable' | 'disable' | 'restart'",
        'id?': 'string',
        'path?': 'string',
        'timeout?': 'number',
      }),
    )
    .output(type(type(ConfigDefaultResponseSchema).or(ConfigTreeSchema)).or(ConfigSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Config: t.procedure
    .input(
      type({
        'action?': "'add' | 'test' | 'update'",
        'id?': 'string',
        'name?': 'string',
        'timeout?': 'number',
      }),
    )
    .output(ConfigDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Data: t.procedure
    .input(
      type({
        'group_by?': type(
          "'dimension' | 'instance' | 'percentage-of-instance' | 'label' | 'node' | 'context' | 'units' | 'selected'",
        ).array(),
        'group_by_label?': 'string',
        'aggregation?': "'min' | 'max' | 'avg' | 'average' | 'sum' | 'percentage' | 'extremes'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'points?': 'number',
        'tier?': 'number',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'time_group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'time_group_options?': 'string',
        'time_resampling?': 'number',
        'format?':
          "'json' | 'json2' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'timeout?': 'number',
        'callback?': 'string',
        'filename?': 'string',
        'tqx?': 'string',
      }),
    )
    .output(type(Jsonwrap2Schema).or(DataJsonFormats2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Data: t.procedure
    .input(
      type({
        'group_by?': type(
          "'dimension' | 'instance' | 'percentage-of-instance' | 'label' | 'node' | 'context' | 'units' | 'selected'",
        ).array(),
        'group_by_label?': 'string',
        'aggregation?': "'min' | 'max' | 'avg' | 'average' | 'sum' | 'percentage' | 'extremes'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'points?': 'number',
        'tier?': 'number',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'time_group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'time_group_options?': 'string',
        'time_resampling?': 'number',
        'format?':
          "'json' | 'json2' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'timeout?': 'number',
        'callback?': 'string',
        'filename?': 'string',
        'tqx?': 'string',
      }),
    )
    .output(type(Jsonwrap2Schema).or(DataJsonFormats2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Data: t.procedure
    .input(
      type({
        'chart?': 'string',
        'context?': 'string',
        'dimension?': 'string[]',
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'points?': 'number',
        'tier?': 'number',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'format?':
          "'json' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
        'group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'group_options?': 'string',
        'gtime?': 'number',
        'timeout?': 'number',
        'callback?': 'string',
        'filename?': 'string',
        'tqx?': 'string',
      }),
    )
    .output(type(Jsonwrap1Schema).or(DataJsonFormats1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allmetrics: t.procedure
    .input(
      type({
        format: "'shell' | 'prometheus' | 'prometheus_all_hosts' | 'json'",
        'filter?': 'string',
        'variables?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'timestamps?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'names?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'oldunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'hideunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'server?': 'string',
        'prefix?': 'string',
        'data?': "'as-collected' | 'average' | 'sum'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BadgeSvg: t.procedure
    .input(
      type({
        'chart?': 'string',
        'dimension?': 'string[]',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'alarm?': 'string',
        'label?': 'string',
        'units?': 'string',
        'label_color?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'value_color?': 'string',
        'text_color_lbl?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'text_color_val?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'multiply?': 'number',
        'divide?': 'number',
        'scale?': 'number',
        'fixed_width_lbl?': 'number',
        'fixed_width_val?': 'number',
        'points?': 'number.integer',
        'group_options?': 'string',
        'precision?': 'number.integer',
        'refresh?': "'auto' | number.integer >= 0",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BadgeSvg: t.procedure
    .input(
      type({
        'chart?': 'string',
        'dimension?': 'string[]',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'alarm?': 'string',
        'label?': 'string',
        'units?': 'string',
        'label_color?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'value_color?': 'string',
        'text_color_lbl?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'text_color_val?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'multiply?': 'number.integer',
        'divide?': 'number.integer',
        'scale?': 'number.integer >= 100',
        'fixed_width_lbl?': 'number.integer',
        'fixed_width_val?': 'number.integer',
        'points?': 'number.integer',
        'group_options?': 'string',
        'precision?': 'number.integer',
        'refresh?': "'auto' | number.integer >= 0",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Allmetrics: t.procedure
    .input(
      type({
        format: "'shell' | 'prometheus' | 'prometheus_all_hosts' | 'json'",
        'filter?': 'string',
        'variables?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'timestamps?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'names?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'oldunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'hideunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'server?': 'string',
        'prefix?': 'string',
        'data?': "'as-collected' | 'average' | 'sum'",
      }),
    )
    .output(type({}).describe('JSON format output (when format=json)'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Alerts: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'alert?': 'string',
        'status?': 'string',
        'options?': 'string',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': 'number.integer >= 1',
      }),
    )
    .output(type({}).describe('Multi-node alert status information'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertTransitions: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'scope_contexts?': 'string',
        'contexts?': 'string',
        'alert?': 'string',
        'transition?': 'string',
        last: 'number.integer >= 1',
        'anchor_gi?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'f_status?': 'string',
        'f_type?': 'string',
        'f_role?': 'string',
        'f_class?': 'string',
        'f_component?': 'string',
        'f_node?': 'string',
        'f_alert?': 'string',
        'f_instance?': 'string',
        'f_context?': 'string',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': 'number.integer >= 1',
      }),
    )
    .output(type({}).describe('Alert transition history with pagination support'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlertConfig: t.procedure
    .input(type({ config: 'string.uuid' }))
    .output(type({}).describe('Alert configuration details'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Variable: t.procedure
    .input(type({ chart: 'string', variable: 'string' }))
    .output(type({}).describe('Variable value and calculation trace'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Info: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': 'number.integer >= 1',
      }),
    )
    .output(type({}).describe('Comprehensive Netdata agent information'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NodeInstances: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': 'number.integer >= 1',
      }),
    )
    .output(type({}).describe('Chart instances organized by node'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamPath: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'timeout?': 'number.integer >= 1',
        'cardinality?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(
      type({
        'nodes?': type(
          type({
            'hostname?': type('string').describe('Node hostname'),
            'machine_guid?': type('string').describe('Unique node identifier'),
            'parent?': type('string').describe('Hostname of parent node (if any)'),
            'parent_guid?': type('string').describe('Machine GUID of parent node'),
            'streaming_status?': type("'live' | 'stale' | 'offline'").describe(
              'Current streaming connection status',
            ),
            'path?': type('string[]').describe('Complete path from this node to root parent'),
          }),
        )
          .array()
          .describe('Array of nodes with streaming path information'),
        'omitted?': type('number.integer').describe(
          'Number of nodes omitted due to cardinality limit',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Versions: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'timeout?': 'number.integer >= 1',
        'cardinality?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(
      type({
        'versions?': type(
          type({
            'hostname?': type('string').describe('Node hostname'),
            'machine_guid?': type('string').describe('Unique node identifier'),
            'version?': type('string').describe('Netdata agent version string'),
            'build_info?': type('string').describe('Build information and timestamp'),
            'commit_hash?': type('string').describe('Git commit hash of the build'),
            'protocol_version?': type('number.integer').describe(
              'Streaming protocol version supported',
            ),
            'features?': type('string[]').describe('Feature flags and capabilities'),
          }),
        )
          .array()
          .describe('Array of version information per node'),
        'omitted?': type('number.integer').describe(
          'Number of nodes omitted due to cardinality limit',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Progress: t.procedure
    .input(type({ transaction: 'string.uuid' }))
    .output(
      type({
        'transaction?': type('string.uuid').describe('The transaction ID being tracked'),
        'status?': type("'running' | 'completed' | 'failed' | 'cancelled'").describe(
          'Current status of the function execution',
        ),
        'percentage?': type('number.integer >= 0 & number.integer <= 100').describe(
          'Completion percentage (0-100)',
        ),
        'message?': type('string').describe('Human-readable status message or error description'),
        'done?': type('number.integer').describe('Number of items processed (if applicable)'),
        'all?': type('number.integer').describe('Total number of items to process (if applicable)'),
        'eta_seconds?': type('number.integer').describe(
          'Estimated time remaining in seconds (if available)',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Function: t.procedure
    .input(type({ function: 'string', 'timeout?': 'number.integer >= 1 & number.integer <= 3600' }))
    .output(type({}).describe('Function-specific response data'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Function: t.procedure
    .input(
      type({
        function: 'string',
        'timeout?': 'number.integer >= 1 & number.integer <= 3600',
        body: type({}).describe('Function-specific parameters (varies by function)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Functions: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'timeout?': 'number.integer >= 1',
        'cardinality?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(
      type({
        'nodes?': type(
          type({
            'hostname?': type('string').describe('Node hostname'),
            'machine_guid?': type('string').describe('Unique node identifier'),
            'functions?': type(
              type({
                'name?': type('string').describe('Function name'),
                'plugin?': type('string').describe('Plugin providing this function'),
                'description?': type('string').describe('Human-readable function description'),
                'parameters?': type(
                  type({ 'name?': 'string', 'required?': 'boolean', 'description?': 'string' }),
                )
                  .array()
                  .describe('Required or optional parameters'),
              }),
            )
              .array()
              .describe('Functions available on this node'),
          }),
        )
          .array()
          .describe('Array of nodes with their available functions'),
        'omitted?': type('number.integer').describe(
          'Number of nodes omitted due to cardinality limit',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Config: t.procedure
    .input(
      type({
        'action?':
          "'tree' | 'get' | 'schema' | 'update' | 'add' | 'remove' | 'enable' | 'disable' | 'test' | 'restart' | 'userconfig'",
        'path?': 'string',
        'id?': 'string',
        'name?': 'string',
        'timeout?': 'number.integer >= 10 & number.integer <= 3600',
      }),
    )
    .output(type({}).describe('Action-specific response data'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Config: t.procedure
    .input(
      type({
        'action?':
          "'tree' | 'get' | 'schema' | 'update' | 'add' | 'remove' | 'enable' | 'disable' | 'test' | 'restart' | 'userconfig'",
        'path?': 'string',
        'id?': 'string',
        'name?': 'string',
        'timeout?': 'number.integer >= 10 & number.integer <= 3600',
        body: type({}).describe('Configuration-specific data structure'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Settings: t.procedure
    .input(type({ 'file?': "'default' | ''" }))
    .output(
      type({
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe('Current version number (auto-incremented on updates)'),
        '+': 'delete',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3Settings: t.procedure
    .input(
      type({
        'file?': "'default' | ''",
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe('Current version from GET request'),
      }),
    )
    .output(type({ 'status?': 'number.integer', 'errorMessage?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3StreamInfo: t.procedure
    .input(type({ 'machine_guid?': 'string.uuid' }))
    .output(
      type({
        'machine_guid?': type('string.uuid').describe('Node machine GUID'),
        'hostname?': type('string').describe('Node hostname'),
        'streaming_mode?': type("'sender' | 'receiver' | 'both' | 'none'").describe(
          'Streaming mode of this node',
        ),
        'sender?': type({
          'connected?': type('boolean').describe('Whether sender is currently connected to parent'),
          'parent_hostname?': type('string').describe('Hostname of parent node'),
          'uptime_seconds?': type('number.integer').describe('Connection uptime in seconds'),
          'reconnects?': type('number.integer').describe('Number of reconnection attempts'),
          'bytes_sent?': type('number.integer').describe('Total bytes sent'),
          'bytes_compressed?': type('number.integer').describe('Bytes after compression'),
          'compression_ratio?': type('number').describe('Compression ratio (original/compressed)'),
          'buffer_used_bytes?': type('number.integer').describe('Current send buffer usage'),
          'buffer_max_bytes?': type('number.integer').describe('Maximum send buffer size'),
          'buffer_used_percentage?': type('number').describe('Buffer fill percentage'),
          'drops?': type('number.integer').describe(
            'Number of dropped metrics due to buffer overflow',
          ),
        }).describe('Sender (child→parent) streaming information'),
        'receiver?': type({
          'children?': type(
            type({
              'machine_guid?': 'string.uuid',
              'hostname?': 'string',
              'connected?': 'boolean',
              'uptime_seconds?': 'number.integer',
              'bytes_received?': 'number.integer',
              'replication_lag_seconds?': 'number.integer',
            }),
          )
            .array()
            .describe('Connected child nodes'),
        }).describe('Receiver (parent←children) streaming information'),
        'protocol_version?': type('number.integer').describe('Streaming protocol version'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3RtcOffer: t.procedure
    .output(
      type({
        'sdp?': type('string').describe(
          'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
        ),
        'type?': type("'answer'").describe('SDP message type (always "answer" for responses)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Claim: t.procedure
    .input(
      type({ 'key?': 'string.uuid', 'token?': 'string', 'url?': 'string.url', 'rooms?': 'string' }),
    )
    .output(ClaimResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerProtection: t.procedure
    .input(
      type({
        'bearer_protection?': BearerProtectionValueSchema,
        claim_id: 'string',
        machine_guid: 'string',
        node_id: 'string.uuid',
      }),
    )
    .output(
      type({
        'bearer_protection?': type('boolean').describe(
          'Current bearer protection state after the operation (true = enabled, false = disabled)',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BearerGetToken: t.procedure
    .input(type({ claim_id: 'string', machine_guid: 'string', node_id: 'string.uuid' }))
    .output(
      type({
        'status?': type('number.integer').describe('HTTP status code (always 200 for success)'),
        'mg?': type('string').describe('Machine GUID of the agent that generated the token'),
        'bearer_protection?': type('boolean').describe(
          'Current bearer protection state (true = enabled, false = disabled)',
        ),
        'token?': type('string.uuid').describe(
          'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
        ),
        'expiration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp (seconds since epoch) when the token expires'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Me: t.procedure
    .output(
      type({
        'auth?': type("'cloud' | 'bearer' | 'god' | 'none'").describe(
          'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
        ),
        'cloud_account_id?': type('string.uuid').describe(
          'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
        ),
        'client_name?': type('string').describe(
          'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
        ),
        'access?': type(
          "'registry' | 'dashboard' | 'data' | 'functions' | 'badges' | 'mgmt' | 'stream' | 'SSL_FORCE' | 'signed_id' | 'sensitive_data'",
        )
          .array()
          .describe(
            'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
          ),
        'user_role?': type(
          "'admin' | 'manager' | 'troubleshooter' | 'observer' | 'member' | 'billing' | 'none'",
        ).describe(
          'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Weights: t.procedure
    .input(
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'baseline_after?': 'number.integer',
        'baseline_before?': 'number.integer',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'tier?': 'number',
        'points?': 'number',
        'timeout?': 'number',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'time_group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'time_group_options?': 'string',
        'limit?': 'number.integer >= 0',
        'cardinality_limit?': 'number.integer >= 0',
      }),
    )
    .output(Weights2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Alerts: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'scope_contexts?': 'string',
        'contexts?': 'string',
        'status?': 'string',
        'alert?': 'string',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': 'number',
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertTransitions: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'scope_contexts?': 'string',
        'contexts?': 'string',
        'alert?': 'string',
        'transition?': 'string',
        'last?': 'number.integer',
        'anchor_gi?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'f_status?': 'string',
        'f_type?': 'string',
        'f_role?': 'string',
        'f_class?': 'string',
        'f_component?': 'string',
        'f_node?': 'string',
        'f_alert?': 'string',
        'f_instance?': 'string',
        'f_context?': 'string',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': 'number',
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AlertConfig: t.procedure.input(type({ config: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Info: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': 'number',
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2NodeInstances: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'after?': 'number.integer',
        'before?': 'number.integer',
        'timeout?': 'number',
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Versions: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'timeout?': 'number',
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Progress: t.procedure.input(type({ transaction: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Functions: t.procedure
    .input(
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'timeout?': 'number',
        'cardinality_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RtcOffer: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Claim: t.procedure
    .input(
      type({ 'key?': 'string.uuid', 'token?': 'string', 'url?': 'string.url', 'rooms?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerProtection: t.procedure
    .input(
      type({
        'bearer_protection?': BearerProtectionValueSchema,
        claim_id: 'string',
        machine_guid: 'string',
        node_id: 'string.uuid',
      }),
    )
    .output(
      type({
        'bearer_protection?': type('boolean').describe(
          'Current bearer protection state after the operation (true = enabled, false = disabled)',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BearerGetToken: t.procedure
    .input(type({ claim_id: 'string', machine_guid: 'string', node_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Weights: t.procedure
    .input(
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'baseline_after?': 'number.integer',
        'baseline_before?': 'number.integer',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'tier?': 'number',
        'points?': 'number',
        'timeout?': 'number',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'time_group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'time_group_options?': 'string',
        'limit?': 'number.integer >= 0',
        'cardinality_limit?': 'number.integer >= 0',
      }),
    )
    .output(Weights2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Weights: t.procedure
    .input(
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'context?': 'string',
        'baseline_after?': 'number.integer',
        'baseline_before?': 'number.integer',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'tier?': 'number',
        'points?': 'number',
        'timeout?': 'number',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'group_options?': 'string',
        'limit?': 'number.integer >= 0',
        'cardinality_limit?': 'number.integer >= 0',
      }),
    )
    .output(WeightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetricCorrelations: t.procedure
    .input(
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'baseline_after?': 'number.integer',
        'baseline_before?': 'number.integer',
        'after?': 'number.integer',
        'before?': 'number.integer',
        'points?': 'number',
        'tier?': 'number',
        'timeout?': 'number',
        'options?': type(
          type.enumerated(
            'jsonwrap',
            'raw',
            'minify',
            'debug',
            'nonzero',
            'null2zero',
            'abs',
            'absolute',
            'display-absolute',
            'flip',
            'reversed',
            'min2max',
            'percentage',
            'seconds',
            'ms',
            'milliseconds',
            'unaligned',
            'match-ids',
            'match-names',
            'anomaly-bit',
            'jw-anomaly-rates',
            'details',
            'group-by-labels',
            'natural-points',
            'virtual-points',
            'selected-tier',
            'all-dimensions',
            'label-quotes',
            'objectrows',
            'google_json',
            'minimal-stats',
            'minimal',
            'long-json-keys',
            'long-keys',
            'mcp-info',
            'rfc3339',
            'cardinality-limit-all',
          ),
        ).array(),
        'group?': type.enumerated(
          'min',
          'max',
          'avg',
          'average',
          'median',
          'stddev',
          'sum',
          'incremental-sum',
          'ses',
          'des',
          'cv',
          'percentage-of-samples',
          'countif',
          'percentage-of-time',
          'number-of-flaps',
          'number-of-times',
          'percentile',
          'percentile25',
          'percentile50',
          'percentile75',
          'percentile80',
          'percentile90',
          'percentile95',
          'percentile97',
          'percentile98',
          'percentile99',
          'trimmed-mean',
          'trimmed-mean1',
          'trimmed-mean2',
          'trimmed-mean3',
          'trimmed-mean5',
          'trimmed-mean10',
          'trimmed-mean15',
          'trimmed-mean20',
          'trimmed-mean25',
          'trimmed-median',
          'trimmed-median1',
          'trimmed-median2',
          'trimmed-median3',
          'trimmed-median5',
          'trimmed-median10',
          'trimmed-median15',
          'trimmed-median20',
          'trimmed-median25',
          'ema',
          'extremes',
          'latest',
        ),
        'group_options?': 'string',
        'limit?': 'number.integer >= 0',
        'cardinality_limit?': 'number.integer >= 0',
      }),
    )
    .output(MetricCorrelationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Function: t.procedure
    .input(type({ function: 'string', 'timeout?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Functions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Alarms: t.procedure
    .input(type({ 'all?': 'boolean', 'active?': 'boolean' }))
    .output(AlarmsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmsValues: t.procedure
    .input(type({ 'all?': 'boolean', 'active?': 'boolean' }))
    .output(AlarmsValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmLog: t.procedure
    .input(type({ 'after?': 'number.integer' }))
    .output(type(AlarmLogEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmCount: t.procedure
    .input(
      type({
        'context?': 'string',
        'status?':
          "'REMOVED' | 'UNDEFINED' | 'UNINITIALIZED' | 'CLEAR' | 'RAISED' | 'WARNING' | 'CRITICAL'",
      }),
    )
    .output(type('number[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlarmVariables: t.procedure
    .input(type({ chart: 'string' }))
    .output(AlarmVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ManageHealth: t.procedure
    .input(
      type({
        'cmd?': "'DISABLE ALL' | 'SILENCE ALL' | 'DISABLE' | 'SILENCE' | 'RESET' | 'LIST'",
        'alarm?': 'string',
        'chart?': 'string',
        'context?': 'string',
        'hosts?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Aclk: t.procedure.output(AclkStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Variable: t.procedure.input(type({ chart: 'string', variable: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Registry: t.procedure
    .input(
      type({
        action: "'hello' | 'access' | 'delete' | 'search' | 'switch'",
        'machine?': 'string.uuid',
        'name?': 'string',
        'url?': 'string.url',
        'delete_url?': 'string.url',
        'for?': 'string.uuid',
        'to?': 'string.uuid',
      }),
    )
    .output(type({}).describe('Response varies by action type'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DbengineStats: t.procedure
    .output(
      type({ '[string]': type({}).describe('Statistics for this specific tier') }).describe(
        'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MlInfo: t.procedure
    .output(type({}).describe('Machine learning detection configuration and status'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
