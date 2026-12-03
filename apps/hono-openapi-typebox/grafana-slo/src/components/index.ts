import { Type, type Static } from 'typebox'

export const ApiErrorResponseSchema = Type.Object(
  { code: Type.Integer(), error: Type.String() },
  { ref: 'api.ErrorResponse', additionalProperties: false },
)

export type ApiErrorResponse = Static<typeof ApiErrorResponseSchema>

export const ApiReportCreateResponseSchema = Type.Object(
  { message: Type.String(), uuid: Type.String() },
  { ref: 'api.ReportCreateResponse', additionalProperties: false },
)

export type ApiReportCreateResponse = Static<typeof ApiReportCreateResponseSchema>

export const ReportV1LabelSchema = Type.Object(
  { key: Type.String(), value: Type.String() },
  { ref: 'report.v1.Label', additionalProperties: false },
)

export type ReportV1Label = Static<typeof ReportV1LabelSchema>

export const ReportV1ReportSloSchema = Type.Object(
  { sloUuid: Type.String() },
  { ref: 'report.v1.ReportSlo', additionalProperties: false },
)

export type ReportV1ReportSlo = Static<typeof ReportV1ReportSloSchema>

export const ReportV1ReportDefinitionSloListSchema = Type.Object(
  { slos: Type.Array(ReportV1ReportSloSchema) },
  { ref: 'report.v1.ReportDefinitionSloList', additionalProperties: false },
)

export type ReportV1ReportDefinitionSloList = Static<typeof ReportV1ReportDefinitionSloListSchema>

export const ReportV1ReportSchema = Type.Object(
  {
    description: Type.String(),
    labels: Type.Optional(Type.Array(ReportV1LabelSchema)),
    name: Type.String(),
    reportDefinition: ReportV1ReportDefinitionSloListSchema,
    timeSpan: Type.String(),
    uuid: Type.String(),
  },
  { ref: 'report.v1.Report', additionalProperties: false },
)

export type ReportV1Report = Static<typeof ReportV1ReportSchema>

export const ApiReportListResponseSchema = Type.Object(
  { reports: Type.Array(ReportV1ReportSchema) },
  { ref: 'api.ReportListResponse', additionalProperties: false },
)

export type ApiReportListResponse = Static<typeof ApiReportListResponseSchema>

export const ApiSLOCreateResponseSchema = Type.Object(
  { message: Type.String(), uuid: Type.String() },
  { ref: 'api.SLOCreateResponse', additionalProperties: false },
)

export type ApiSLOCreateResponse = Static<typeof ApiSLOCreateResponseSchema>

export const SloV00AdvancedOptionsSchema = Type.Object(
  { minFailures: Type.Optional(Type.Integer()) },
  { ref: 'slo.v0_0.AdvancedOptions', additionalProperties: false },
)

export type SloV00AdvancedOptions = Static<typeof SloV00AdvancedOptionsSchema>

export const SloV00LabelSchema = Type.Object(
  { key: Type.String(), value: Type.String() },
  { ref: 'slo.v0_0.Label', additionalProperties: false },
)

export type SloV00Label = Static<typeof SloV00LabelSchema>

export const SloV00AlertEnrichmentSchema = Type.Object(
  { type: Type.String() },
  { ref: 'slo.v0_0.AlertEnrichment', additionalProperties: false },
)

export type SloV00AlertEnrichment = Static<typeof SloV00AlertEnrichmentSchema>

export const SloV00AlertingMetadataSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Array(SloV00LabelSchema)),
    enrichments: Type.Optional(Type.Array(SloV00AlertEnrichmentSchema)),
    labels: Type.Optional(Type.Array(SloV00LabelSchema)),
  },
  { ref: 'slo.v0_0.AlertingMetadata', additionalProperties: false },
)

export type SloV00AlertingMetadata = Static<typeof SloV00AlertingMetadataSchema>

export const SloV00AlertingSchema = Type.Object(
  {
    advancedOptions: Type.Optional(SloV00AdvancedOptionsSchema),
    annotations: Type.Optional(Type.Array(SloV00LabelSchema)),
    fastBurn: Type.Optional(SloV00AlertingMetadataSchema),
    labels: Type.Optional(Type.Array(SloV00LabelSchema)),
    slowBurn: Type.Optional(SloV00AlertingMetadataSchema),
  },
  { ref: 'slo.v0_0.Alerting', additionalProperties: false },
)

export type SloV00Alerting = Static<typeof SloV00AlertingSchema>

export const SloV00DestinationDatasourceSchema = Type.Object(
  { type: Type.Optional(Type.String()), uid: Type.Optional(Type.String()) },
  { ref: 'slo.v0_0.DestinationDatasource', additionalProperties: false },
)

export type SloV00DestinationDatasource = Static<typeof SloV00DestinationDatasourceSchema>

export const SloV00FolderSchema = Type.Object(
  { uid: Type.Optional(Type.String()) },
  { ref: 'slo.v0_0.Folder', additionalProperties: false },
)

export type SloV00Folder = Static<typeof SloV00FolderSchema>

export const SloV00ObjectiveSchema = Type.Object(
  { value: Type.Number(), window: Type.String() },
  { ref: 'slo.v0_0.Objective', additionalProperties: false },
)

export type SloV00Objective = Static<typeof SloV00ObjectiveSchema>

export const SloV00MetricDefSchema = Type.Object(
  { prometheusMetric: Type.String(), type: Type.Optional(Type.String()) },
  { ref: 'slo.v0_0.MetricDef', additionalProperties: false },
)

export type SloV00MetricDef = Static<typeof SloV00MetricDefSchema>

export const SloV00FailureRatioQuerySchema = Type.Object(
  {
    failureMetric: SloV00MetricDefSchema,
    groupByLabels: Type.Optional(Type.Array(Type.String())),
    sourceDatasourceUid: Type.Optional(Type.String()),
    totalMetric: SloV00MetricDefSchema,
  },
  { ref: 'slo.v0_0.FailureRatioQuery', additionalProperties: false },
)

export type SloV00FailureRatioQuery = Static<typeof SloV00FailureRatioQuerySchema>

export const SloV00ThresholdSchema = Type.Object(
  {
    operator: Type.Union([
      Type.Literal('<'),
      Type.Literal('<='),
      Type.Literal('=='),
      Type.Literal('!='),
      Type.Literal('>='),
      Type.Literal('>'),
    ]),
    value: Type.Number(),
  },
  { ref: 'slo.v0_0.Threshold', additionalProperties: false },
)

export type SloV00Threshold = Static<typeof SloV00ThresholdSchema>

export const SloV00FailureThresholdQuerySchema = Type.Object(
  {
    failureThresholdExpression: Type.String(),
    groupByLabels: Type.Optional(Type.Array(Type.String())),
    sourceDatasourceUid: Type.Optional(Type.String()),
    threshold: SloV00ThresholdSchema,
  },
  { ref: 'slo.v0_0.FailureThresholdQuery', additionalProperties: false },
)

export type SloV00FailureThresholdQuery = Static<typeof SloV00FailureThresholdQuerySchema>

export const SloV00FreeformQuerySchema = Type.Object(
  { query: Type.String(), sourceDatasourceUid: Type.Optional(Type.String()) },
  { ref: 'slo.v0_0.FreeformQuery', additionalProperties: false },
)

export type SloV00FreeformQuery = Static<typeof SloV00FreeformQuerySchema>

export const SloV00GrafanaQueriesSchema = Type.Object(
  { grafanaQueries: Type.Array(Type.Record(Type.String(), Type.Any())) },
  { ref: 'slo.v0_0.GrafanaQueries', additionalProperties: false },
)

export type SloV00GrafanaQueries = Static<typeof SloV00GrafanaQueriesSchema>

export const SloV00RatioQuerySchema = Type.Object(
  {
    groupByLabels: Type.Optional(Type.Array(Type.String())),
    sourceDatasourceUid: Type.Optional(Type.String()),
    successMetric: SloV00MetricDefSchema,
    totalMetric: SloV00MetricDefSchema,
  },
  { ref: 'slo.v0_0.RatioQuery', additionalProperties: false },
)

export type SloV00RatioQuery = Static<typeof SloV00RatioQuerySchema>

export const SloV00ThresholdQuerySchema = Type.Object(
  {
    groupByLabels: Type.Optional(Type.Array(Type.String())),
    sourceDatasourceUid: Type.Optional(Type.String()),
    threshold: SloV00ThresholdSchema,
    thresholdExpression: Type.String(),
  },
  { ref: 'slo.v0_0.ThresholdQuery', additionalProperties: false },
)

export type SloV00ThresholdQuery = Static<typeof SloV00ThresholdQuerySchema>

export const SloV00QuerySchema = Type.Object(
  {
    failureRatio: Type.Optional(SloV00FailureRatioQuerySchema),
    failureThreshold: Type.Optional(SloV00FailureThresholdQuerySchema),
    freeform: Type.Optional(SloV00FreeformQuerySchema),
    grafanaQueries: Type.Optional(SloV00GrafanaQueriesSchema),
    ratio: Type.Optional(SloV00RatioQuerySchema),
    threshold: Type.Optional(SloV00ThresholdQuerySchema),
    type: Type.Union([
      Type.Literal('freeform'),
      Type.Literal('ratio'),
      Type.Literal('threshold'),
      Type.Literal('failureThreshold'),
    ]),
  },
  { ref: 'slo.v0_0.Query', additionalProperties: false },
)

export type SloV00Query = Static<typeof SloV00QuerySchema>

export const SloV00DashboardRefSchema = Type.Object(
  { UID: Type.String() },
  { ref: 'slo.v0_0.DashboardRef', additionalProperties: false },
)

export type SloV00DashboardRef = Static<typeof SloV00DashboardRefSchema>

export const SloV00MaintenanceEventSchema = Type.Object(
  {
    endTimeIso8601: Type.Optional(Type.String()),
    name: Type.String(),
    startTimeIso8601: Type.String(),
  },
  { ref: 'slo.v0_0.MaintenanceEvent', additionalProperties: false },
)

export type SloV00MaintenanceEvent = Static<typeof SloV00MaintenanceEventSchema>

export const SloV00StatusSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('created'),
      Type.Literal('creating'),
      Type.Literal('deleting'),
      Type.Literal('error'),
      Type.Literal('unknown'),
      Type.Literal('updated'),
      Type.Literal('updating'),
    ]),
  },
  { ref: 'slo.v0_0.Status', additionalProperties: false },
)

export type SloV00Status = Static<typeof SloV00StatusSchema>

export const SloV00ReadOnlySchema = Type.Object(
  {
    allowedActions: Type.Optional(Type.Array(Type.String())),
    creationTimestamp: Type.Integer(),
    drillDownDashboardRef: Type.Optional(SloV00DashboardRefSchema),
    maintenanceEvents: Type.Optional(Type.Array(SloV00MaintenanceEventSchema)),
    parsesAsRatio: Type.Optional(Type.Boolean()),
    provenance: Type.Optional(Type.String()),
    sourceDatasource: Type.Optional(SloV00DestinationDatasourceSchema),
    status: Type.Optional(SloV00StatusSchema),
  },
  { ref: 'slo.v0_0.ReadOnly', additionalProperties: false },
)

export type SloV00ReadOnly = Static<typeof SloV00ReadOnlySchema>

export const SloV00SloSchema = Type.Object(
  {
    alerting: Type.Optional(SloV00AlertingSchema),
    customDashboardUid: Type.Optional(Type.String()),
    description: Type.String(),
    destinationDatasource: Type.Optional(SloV00DestinationDatasourceSchema),
    folder: Type.Optional(SloV00FolderSchema),
    labels: Type.Optional(Type.Array(SloV00LabelSchema)),
    name: Type.String(),
    objectives: Type.Array(SloV00ObjectiveSchema),
    query: SloV00QuerySchema,
    readOnly: Type.Optional(SloV00ReadOnlySchema),
    searchExpression: Type.Optional(Type.String()),
    uuid: Type.String(),
  },
  { ref: 'slo.v0_0.Slo', additionalProperties: false },
)

export type SloV00Slo = Static<typeof SloV00SloSchema>

export const ApiSLOListResponseSchema = Type.Object(
  { slos: Type.Array(SloV00SloSchema) },
  { ref: 'api.SLOListResponse', additionalProperties: false },
)

export type ApiSLOListResponse = Static<typeof ApiSLOListResponseSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
