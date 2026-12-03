import { Schema, SchemaTransformation } from 'effect'

export const ApiErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    error: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'error'].includes(key)),
    ),
  )
  .annotate({ identifier: 'api.ErrorResponse' })

export type ApiErrorResponse = Schema.Schema.Type<typeof ApiErrorResponseSchema>

export const ApiReportCreateResponseSchema = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String, uuid: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'uuid'].includes(key)),
    ),
  )
  .annotate({ identifier: 'api.ReportCreateResponse' })

export type ApiReportCreateResponse = Schema.Schema.Type<typeof ApiReportCreateResponseSchema>

export const ReportV1LabelSchema = Schema.StructWithRest(
  Schema.Struct({ key: Schema.String, value: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({ identifier: 'report.v1.Label' })

export type ReportV1Label = Schema.Schema.Type<typeof ReportV1LabelSchema>

export const ReportV1ReportSloSchema = Schema.StructWithRest(
  Schema.Struct({ sloUuid: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['sloUuid'].includes(key))))
  .annotate({ identifier: 'report.v1.ReportSlo' })

export type ReportV1ReportSlo = Schema.Schema.Type<typeof ReportV1ReportSloSchema>

export const ReportV1ReportDefinitionSloListSchema = Schema.StructWithRest(
  Schema.Struct({ slos: Schema.Array(ReportV1ReportSloSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['slos'].includes(key))))
  .annotate({ identifier: 'report.v1.ReportDefinitionSloList' })

export type ReportV1ReportDefinitionSloList = Schema.Schema.Type<
  typeof ReportV1ReportDefinitionSloListSchema
>

export const ReportV1ReportSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String,
    labels: Schema.optionalKey(Schema.Array(ReportV1LabelSchema)),
    name: Schema.String,
    reportDefinition: ReportV1ReportDefinitionSloListSchema,
    timeSpan: Schema.String,
    uuid: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'labels', 'name', 'reportDefinition', 'timeSpan', 'uuid'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'report.v1.Report' })

export type ReportV1Report = Schema.Schema.Type<typeof ReportV1ReportSchema>

export const ApiReportListResponseSchema = Schema.StructWithRest(
  Schema.Struct({ reports: Schema.Array(ReportV1ReportSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['reports'].includes(key))))
  .annotate({ identifier: 'api.ReportListResponse' })

export type ApiReportListResponse = Schema.Schema.Type<typeof ApiReportListResponseSchema>

export const ApiSLOCreateResponseSchema = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String, uuid: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'uuid'].includes(key)),
    ),
  )
  .annotate({ identifier: 'api.SLOCreateResponse' })

export type ApiSLOCreateResponse = Schema.Schema.Type<typeof ApiSLOCreateResponseSchema>

export const SloV00AdvancedOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    minFailures: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['minFailures'].includes(key))),
  )
  .annotate({ identifier: 'slo.v0_0.AdvancedOptions' })

export type SloV00AdvancedOptions = Schema.Schema.Type<typeof SloV00AdvancedOptionsSchema>

export const SloV00LabelSchema = Schema.StructWithRest(
  Schema.Struct({ key: Schema.String, value: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({ identifier: 'slo.v0_0.Label' })

export type SloV00Label = Schema.Schema.Type<typeof SloV00LabelSchema>

export const SloV00AlertEnrichmentSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
  .annotate({ identifier: 'slo.v0_0.AlertEnrichment' })

export type SloV00AlertEnrichment = Schema.Schema.Type<typeof SloV00AlertEnrichmentSchema>

export const SloV00AlertingMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    annotations: Schema.optionalKey(Schema.Array(SloV00LabelSchema)),
    enrichments: Schema.optionalKey(Schema.Array(SloV00AlertEnrichmentSchema)),
    labels: Schema.optionalKey(Schema.Array(SloV00LabelSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['annotations', 'enrichments', 'labels'].includes(key)),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.AlertingMetadata' })

export type SloV00AlertingMetadata = Schema.Schema.Type<typeof SloV00AlertingMetadataSchema>

export const SloV00AlertingSchema = Schema.StructWithRest(
  Schema.Struct({
    advancedOptions: Schema.optionalKey(SloV00AdvancedOptionsSchema),
    annotations: Schema.optionalKey(Schema.Array(SloV00LabelSchema)),
    fastBurn: Schema.optionalKey(SloV00AlertingMetadataSchema),
    labels: Schema.optionalKey(Schema.Array(SloV00LabelSchema)),
    slowBurn: Schema.optionalKey(SloV00AlertingMetadataSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['advancedOptions', 'annotations', 'fastBurn', 'labels', 'slowBurn'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.Alerting' })

export type SloV00Alerting = Schema.Schema.Type<typeof SloV00AlertingSchema>

export const SloV00DestinationDatasourceSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(Schema.String),
    uid: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'uid'].includes(key))),
  )
  .annotate({ identifier: 'slo.v0_0.DestinationDatasource' })

export type SloV00DestinationDatasource = Schema.Schema.Type<
  typeof SloV00DestinationDatasourceSchema
>

export const SloV00FolderSchema = Schema.StructWithRest(
  Schema.Struct({ uid: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['uid'].includes(key))))
  .annotate({ identifier: 'slo.v0_0.Folder' })

export type SloV00Folder = Schema.Schema.Type<typeof SloV00FolderSchema>

export const SloV00ObjectiveSchema = Schema.StructWithRest(
  Schema.Struct({ value: Schema.Number, window: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'window'].includes(key)),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.Objective' })

export type SloV00Objective = Schema.Schema.Type<typeof SloV00ObjectiveSchema>

export const SloV00MetricDefSchema = Schema.StructWithRest(
  Schema.Struct({ prometheusMetric: Schema.String, type: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['prometheusMetric', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.MetricDef' })

export type SloV00MetricDef = Schema.Schema.Type<typeof SloV00MetricDefSchema>

export const SloV00FailureRatioQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    failureMetric: SloV00MetricDefSchema,
    groupByLabels: Schema.optionalKey(Schema.Array(Schema.String)),
    sourceDatasourceUid: Schema.optionalKey(Schema.String),
    totalMetric: SloV00MetricDefSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['failureMetric', 'groupByLabels', 'sourceDatasourceUid', 'totalMetric'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.FailureRatioQuery' })

export type SloV00FailureRatioQuery = Schema.Schema.Type<typeof SloV00FailureRatioQuerySchema>

export const SloV00ThresholdSchema = Schema.StructWithRest(
  Schema.Struct({
    operator: Schema.Literals(['<', '<=', '==', '!=', '>=', '>']),
    value: Schema.Number,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['operator', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.Threshold' })

export type SloV00Threshold = Schema.Schema.Type<typeof SloV00ThresholdSchema>

export const SloV00FailureThresholdQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    failureThresholdExpression: Schema.String,
    groupByLabels: Schema.optionalKey(Schema.Array(Schema.String)),
    sourceDatasourceUid: Schema.optionalKey(Schema.String),
    threshold: SloV00ThresholdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'failureThresholdExpression',
          'groupByLabels',
          'sourceDatasourceUid',
          'threshold',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.FailureThresholdQuery' })

export type SloV00FailureThresholdQuery = Schema.Schema.Type<
  typeof SloV00FailureThresholdQuerySchema
>

export const SloV00FreeformQuerySchema = Schema.StructWithRest(
  Schema.Struct({ query: Schema.String, sourceDatasourceUid: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'sourceDatasourceUid'].includes(key)),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.FreeformQuery' })

export type SloV00FreeformQuery = Schema.Schema.Type<typeof SloV00FreeformQuerySchema>

export const SloV00GrafanaQueriesSchema = Schema.StructWithRest(
  Schema.Struct({ grafanaQueries: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['grafanaQueries'].includes(key)),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.GrafanaQueries' })

export type SloV00GrafanaQueries = Schema.Schema.Type<typeof SloV00GrafanaQueriesSchema>

export const SloV00RatioQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    groupByLabels: Schema.optionalKey(Schema.Array(Schema.String)),
    sourceDatasourceUid: Schema.optionalKey(Schema.String),
    successMetric: SloV00MetricDefSchema,
    totalMetric: SloV00MetricDefSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['groupByLabels', 'sourceDatasourceUid', 'successMetric', 'totalMetric'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.RatioQuery' })

export type SloV00RatioQuery = Schema.Schema.Type<typeof SloV00RatioQuerySchema>

export const SloV00ThresholdQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    groupByLabels: Schema.optionalKey(Schema.Array(Schema.String)),
    sourceDatasourceUid: Schema.optionalKey(Schema.String),
    threshold: SloV00ThresholdSchema,
    thresholdExpression: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['groupByLabels', 'sourceDatasourceUid', 'threshold', 'thresholdExpression'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.ThresholdQuery' })

export type SloV00ThresholdQuery = Schema.Schema.Type<typeof SloV00ThresholdQuerySchema>

export const SloV00QuerySchema = Schema.StructWithRest(
  Schema.Struct({
    failureRatio: Schema.optionalKey(SloV00FailureRatioQuerySchema),
    failureThreshold: Schema.optionalKey(SloV00FailureThresholdQuerySchema),
    freeform: Schema.optionalKey(SloV00FreeformQuerySchema),
    grafanaQueries: Schema.optionalKey(SloV00GrafanaQueriesSchema),
    ratio: Schema.optionalKey(SloV00RatioQuerySchema),
    threshold: Schema.optionalKey(SloV00ThresholdQuerySchema),
    type: Schema.Literals(['freeform', 'ratio', 'threshold', 'failureThreshold']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'failureRatio',
          'failureThreshold',
          'freeform',
          'grafanaQueries',
          'ratio',
          'threshold',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.Query' })

export type SloV00Query = Schema.Schema.Type<typeof SloV00QuerySchema>

export const SloV00DashboardRefSchema = Schema.StructWithRest(
  Schema.Struct({ UID: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['UID'].includes(key))))
  .annotate({ identifier: 'slo.v0_0.DashboardRef' })

export type SloV00DashboardRef = Schema.Schema.Type<typeof SloV00DashboardRefSchema>

export const SloV00MaintenanceEventSchema = Schema.StructWithRest(
  Schema.Struct({
    endTimeIso8601: Schema.optionalKey(Schema.String),
    name: Schema.String,
    startTimeIso8601: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endTimeIso8601', 'name', 'startTimeIso8601'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.MaintenanceEvent' })

export type SloV00MaintenanceEvent = Schema.Schema.Type<typeof SloV00MaintenanceEventSchema>

export const SloV00StatusSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    type: Schema.Literals([
      'created',
      'creating',
      'deleting',
      'error',
      'unknown',
      'updated',
      'updating',
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.Status' })

export type SloV00Status = Schema.Schema.Type<typeof SloV00StatusSchema>

export const SloV00ReadOnlySchema = Schema.StructWithRest(
  Schema.Struct({
    allowedActions: Schema.optionalKey(Schema.Array(Schema.String)),
    creationTimestamp: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    drillDownDashboardRef: Schema.optionalKey(SloV00DashboardRefSchema),
    maintenanceEvents: Schema.optionalKey(Schema.Array(SloV00MaintenanceEventSchema)),
    parsesAsRatio: Schema.optionalKey(Schema.Boolean),
    provenance: Schema.optionalKey(Schema.String),
    sourceDatasource: Schema.optionalKey(SloV00DestinationDatasourceSchema),
    status: Schema.optionalKey(SloV00StatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowedActions',
          'creationTimestamp',
          'drillDownDashboardRef',
          'maintenanceEvents',
          'parsesAsRatio',
          'provenance',
          'sourceDatasource',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.ReadOnly' })

export type SloV00ReadOnly = Schema.Schema.Type<typeof SloV00ReadOnlySchema>

export const SloV00SloSchema = Schema.StructWithRest(
  Schema.Struct({
    alerting: Schema.optionalKey(SloV00AlertingSchema),
    customDashboardUid: Schema.optionalKey(Schema.String),
    description: Schema.String,
    destinationDatasource: Schema.optionalKey(SloV00DestinationDatasourceSchema),
    folder: Schema.optionalKey(SloV00FolderSchema),
    labels: Schema.optionalKey(Schema.Array(SloV00LabelSchema)),
    name: Schema.String,
    objectives: Schema.Array(SloV00ObjectiveSchema),
    query: SloV00QuerySchema,
    readOnly: Schema.optionalKey(SloV00ReadOnlySchema),
    searchExpression: Schema.optionalKey(Schema.String),
    uuid: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'alerting',
          'customDashboardUid',
          'description',
          'destinationDatasource',
          'folder',
          'labels',
          'name',
          'objectives',
          'query',
          'readOnly',
          'searchExpression',
          'uuid',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'slo.v0_0.Slo' })

export type SloV00Slo = Schema.Schema.Type<typeof SloV00SloSchema>

export const ApiSLOListResponseSchema = Schema.StructWithRest(
  Schema.Struct({ slos: Schema.Array(SloV00SloSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['slos'].includes(key))))
  .annotate({ identifier: 'api.SLOListResponse' })

export type ApiSLOListResponse = Schema.Schema.Type<typeof ApiSLOListResponseSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
