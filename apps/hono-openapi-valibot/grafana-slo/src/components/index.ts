import * as v from 'valibot'

export const ApiErrorResponseSchema = v.pipe(
  v.strictObject({
    code: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    error: v.string(),
  }),
  v.metadata({ ref: 'api.ErrorResponse' }),
)

export type ApiErrorResponse = v.InferOutput<typeof ApiErrorResponseSchema>

export const ApiReportCreateResponseSchema = v.pipe(
  v.strictObject({ message: v.string(), uuid: v.string() }),
  v.metadata({ ref: 'api.ReportCreateResponse' }),
)

export type ApiReportCreateResponse = v.InferOutput<typeof ApiReportCreateResponseSchema>

export const ReportV1LabelSchema = v.pipe(
  v.strictObject({ key: v.string(), value: v.string() }),
  v.metadata({ ref: 'report.v1.Label' }),
)

export type ReportV1Label = v.InferOutput<typeof ReportV1LabelSchema>

export const ReportV1ReportSloSchema = v.pipe(
  v.strictObject({ sloUuid: v.string() }),
  v.metadata({ ref: 'report.v1.ReportSlo' }),
)

export type ReportV1ReportSlo = v.InferOutput<typeof ReportV1ReportSloSchema>

export const ReportV1ReportDefinitionSloListSchema = v.pipe(
  v.strictObject({ slos: v.array(ReportV1ReportSloSchema) }),
  v.metadata({ ref: 'report.v1.ReportDefinitionSloList' }),
)

export type ReportV1ReportDefinitionSloList = v.InferOutput<
  typeof ReportV1ReportDefinitionSloListSchema
>

export const ReportV1ReportSchema = v.pipe(
  v.strictObject({
    description: v.string(),
    labels: v.optional(v.array(ReportV1LabelSchema)),
    name: v.string(),
    reportDefinition: ReportV1ReportDefinitionSloListSchema,
    timeSpan: v.string(),
    uuid: v.string(),
  }),
  v.metadata({ ref: 'report.v1.Report' }),
)

export type ReportV1Report = v.InferOutput<typeof ReportV1ReportSchema>

export const ApiReportListResponseSchema = v.pipe(
  v.strictObject({ reports: v.array(ReportV1ReportSchema) }),
  v.metadata({ ref: 'api.ReportListResponse' }),
)

export type ApiReportListResponse = v.InferOutput<typeof ApiReportListResponseSchema>

export const ApiSLOCreateResponseSchema = v.pipe(
  v.strictObject({ message: v.string(), uuid: v.string() }),
  v.metadata({ ref: 'api.SLOCreateResponse' }),
)

export type ApiSLOCreateResponse = v.InferOutput<typeof ApiSLOCreateResponseSchema>

export const SloV00AdvancedOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      minFailures: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'slo.v0_0.AdvancedOptions' }),
)

export type SloV00AdvancedOptions = v.InferOutput<typeof SloV00AdvancedOptionsSchema>

export const SloV00LabelSchema = v.pipe(
  v.strictObject({ key: v.string(), value: v.string() }),
  v.metadata({ ref: 'slo.v0_0.Label' }),
)

export type SloV00Label = v.InferOutput<typeof SloV00LabelSchema>

export const SloV00AlertEnrichmentSchema = v.pipe(
  v.strictObject({ type: v.string() }),
  v.metadata({ ref: 'slo.v0_0.AlertEnrichment' }),
)

export type SloV00AlertEnrichment = v.InferOutput<typeof SloV00AlertEnrichmentSchema>

export const SloV00AlertingMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      annotations: v.array(SloV00LabelSchema),
      enrichments: v.array(SloV00AlertEnrichmentSchema),
      labels: v.array(SloV00LabelSchema),
    }),
  ),
  v.metadata({ ref: 'slo.v0_0.AlertingMetadata' }),
)

export type SloV00AlertingMetadata = v.InferOutput<typeof SloV00AlertingMetadataSchema>

export const SloV00AlertingSchema = v.pipe(
  v.partial(
    v.strictObject({
      advancedOptions: SloV00AdvancedOptionsSchema,
      annotations: v.array(SloV00LabelSchema),
      fastBurn: SloV00AlertingMetadataSchema,
      labels: v.array(SloV00LabelSchema),
      slowBurn: SloV00AlertingMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'slo.v0_0.Alerting' }),
)

export type SloV00Alerting = v.InferOutput<typeof SloV00AlertingSchema>

export const SloV00DestinationDatasourceSchema = v.pipe(
  v.partial(v.strictObject({ type: v.string(), uid: v.string() })),
  v.metadata({ ref: 'slo.v0_0.DestinationDatasource' }),
)

export type SloV00DestinationDatasource = v.InferOutput<typeof SloV00DestinationDatasourceSchema>

export const SloV00FolderSchema = v.pipe(
  v.partial(v.strictObject({ uid: v.string() })),
  v.metadata({ ref: 'slo.v0_0.Folder' }),
)

export type SloV00Folder = v.InferOutput<typeof SloV00FolderSchema>

export const SloV00ObjectiveSchema = v.pipe(
  v.strictObject({ value: v.number(), window: v.string() }),
  v.metadata({ ref: 'slo.v0_0.Objective' }),
)

export type SloV00Objective = v.InferOutput<typeof SloV00ObjectiveSchema>

export const SloV00MetricDefSchema = v.pipe(
  v.strictObject({ prometheusMetric: v.string(), type: v.optional(v.string()) }),
  v.metadata({ ref: 'slo.v0_0.MetricDef' }),
)

export type SloV00MetricDef = v.InferOutput<typeof SloV00MetricDefSchema>

export const SloV00FailureRatioQuerySchema = v.pipe(
  v.strictObject({
    failureMetric: SloV00MetricDefSchema,
    groupByLabels: v.optional(v.array(v.string())),
    sourceDatasourceUid: v.optional(v.string()),
    totalMetric: SloV00MetricDefSchema,
  }),
  v.metadata({ ref: 'slo.v0_0.FailureRatioQuery' }),
)

export type SloV00FailureRatioQuery = v.InferOutput<typeof SloV00FailureRatioQuerySchema>

export const SloV00ThresholdSchema = v.pipe(
  v.strictObject({ operator: v.picklist(['<', '<=', '==', '!=', '>=', '>']), value: v.number() }),
  v.metadata({ ref: 'slo.v0_0.Threshold' }),
)

export type SloV00Threshold = v.InferOutput<typeof SloV00ThresholdSchema>

export const SloV00FailureThresholdQuerySchema = v.pipe(
  v.strictObject({
    failureThresholdExpression: v.string(),
    groupByLabels: v.optional(v.array(v.string())),
    sourceDatasourceUid: v.optional(v.string()),
    threshold: SloV00ThresholdSchema,
  }),
  v.metadata({ ref: 'slo.v0_0.FailureThresholdQuery' }),
)

export type SloV00FailureThresholdQuery = v.InferOutput<typeof SloV00FailureThresholdQuerySchema>

export const SloV00FreeformQuerySchema = v.pipe(
  v.strictObject({ query: v.string(), sourceDatasourceUid: v.optional(v.string()) }),
  v.metadata({ ref: 'slo.v0_0.FreeformQuery' }),
)

export type SloV00FreeformQuery = v.InferOutput<typeof SloV00FreeformQuerySchema>

export const SloV00GrafanaQueriesSchema = v.pipe(
  v.strictObject({ grafanaQueries: v.array(v.record(v.string(), v.any())) }),
  v.metadata({ ref: 'slo.v0_0.GrafanaQueries' }),
)

export type SloV00GrafanaQueries = v.InferOutput<typeof SloV00GrafanaQueriesSchema>

export const SloV00RatioQuerySchema = v.pipe(
  v.strictObject({
    groupByLabels: v.optional(v.array(v.string())),
    sourceDatasourceUid: v.optional(v.string()),
    successMetric: SloV00MetricDefSchema,
    totalMetric: SloV00MetricDefSchema,
  }),
  v.metadata({ ref: 'slo.v0_0.RatioQuery' }),
)

export type SloV00RatioQuery = v.InferOutput<typeof SloV00RatioQuerySchema>

export const SloV00ThresholdQuerySchema = v.pipe(
  v.strictObject({
    groupByLabels: v.optional(v.array(v.string())),
    sourceDatasourceUid: v.optional(v.string()),
    threshold: SloV00ThresholdSchema,
    thresholdExpression: v.string(),
  }),
  v.metadata({ ref: 'slo.v0_0.ThresholdQuery' }),
)

export type SloV00ThresholdQuery = v.InferOutput<typeof SloV00ThresholdQuerySchema>

export const SloV00QuerySchema = v.pipe(
  v.strictObject({
    failureRatio: v.optional(SloV00FailureRatioQuerySchema),
    failureThreshold: v.optional(SloV00FailureThresholdQuerySchema),
    freeform: v.optional(SloV00FreeformQuerySchema),
    grafanaQueries: v.optional(SloV00GrafanaQueriesSchema),
    ratio: v.optional(SloV00RatioQuerySchema),
    threshold: v.optional(SloV00ThresholdQuerySchema),
    type: v.picklist(['freeform', 'ratio', 'threshold', 'failureThreshold']),
  }),
  v.metadata({ ref: 'slo.v0_0.Query' }),
)

export type SloV00Query = v.InferOutput<typeof SloV00QuerySchema>

export const SloV00DashboardRefSchema = v.pipe(
  v.strictObject({ UID: v.string() }),
  v.metadata({ ref: 'slo.v0_0.DashboardRef' }),
)

export type SloV00DashboardRef = v.InferOutput<typeof SloV00DashboardRefSchema>

export const SloV00MaintenanceEventSchema = v.pipe(
  v.strictObject({
    endTimeIso8601: v.optional(v.string()),
    name: v.string(),
    startTimeIso8601: v.string(),
  }),
  v.metadata({ ref: 'slo.v0_0.MaintenanceEvent' }),
)

export type SloV00MaintenanceEvent = v.InferOutput<typeof SloV00MaintenanceEventSchema>

export const SloV00StatusSchema = v.pipe(
  v.strictObject({
    message: v.optional(v.string()),
    type: v.picklist([
      'created',
      'creating',
      'deleting',
      'error',
      'unknown',
      'updated',
      'updating',
    ]),
  }),
  v.metadata({ ref: 'slo.v0_0.Status' }),
)

export type SloV00Status = v.InferOutput<typeof SloV00StatusSchema>

export const SloV00ReadOnlySchema = v.pipe(
  v.strictObject({
    allowedActions: v.optional(v.array(v.string())),
    creationTimestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    drillDownDashboardRef: v.optional(SloV00DashboardRefSchema),
    maintenanceEvents: v.optional(v.array(SloV00MaintenanceEventSchema)),
    parsesAsRatio: v.optional(v.boolean()),
    provenance: v.optional(v.string()),
    sourceDatasource: v.optional(SloV00DestinationDatasourceSchema),
    status: v.optional(SloV00StatusSchema),
  }),
  v.metadata({ ref: 'slo.v0_0.ReadOnly' }),
)

export type SloV00ReadOnly = v.InferOutput<typeof SloV00ReadOnlySchema>

export const SloV00SloSchema = v.pipe(
  v.strictObject({
    alerting: v.optional(SloV00AlertingSchema),
    customDashboardUid: v.optional(v.string()),
    description: v.string(),
    destinationDatasource: v.optional(SloV00DestinationDatasourceSchema),
    folder: v.optional(SloV00FolderSchema),
    labels: v.optional(v.array(SloV00LabelSchema)),
    name: v.string(),
    objectives: v.array(SloV00ObjectiveSchema),
    query: SloV00QuerySchema,
    readOnly: v.optional(SloV00ReadOnlySchema),
    searchExpression: v.optional(v.string()),
    uuid: v.string(),
  }),
  v.metadata({ ref: 'slo.v0_0.Slo' }),
)

export type SloV00Slo = v.InferOutput<typeof SloV00SloSchema>

export const ApiSLOListResponseSchema = v.pipe(
  v.strictObject({ slos: v.array(SloV00SloSchema) }),
  v.metadata({ ref: 'api.SLOListResponse' }),
)

export type ApiSLOListResponse = v.InferOutput<typeof ApiSLOListResponseSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
