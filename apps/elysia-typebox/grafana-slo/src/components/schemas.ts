import { t } from 'elysia'

export const ApiErrorResponseSchema = t.Object(
  { code: t.Integer({ format: 'int64', maximum: 9007199254740991 }), error: t.String() },
  { additionalProperties: false },
)

export const ApiReportCreateResponseSchema = t.Object(
  { message: t.String(), uuid: t.String() },
  { additionalProperties: false },
)

export const ReportV1LabelSchema = t.Object(
  { key: t.String(), value: t.String() },
  { additionalProperties: false },
)

export const ReportV1ReportSloSchema = t.Object(
  { sloUuid: t.String() },
  { additionalProperties: false },
)

export const ReportV1ReportDefinitionSloListSchema = t.Object(
  { slos: t.Array(ReportV1ReportSloSchema) },
  { additionalProperties: false },
)

export const ReportV1ReportSchema = t.Object(
  {
    description: t.String(),
    labels: t.Optional(t.Array(ReportV1LabelSchema)),
    name: t.String(),
    reportDefinition: ReportV1ReportDefinitionSloListSchema,
    timeSpan: t.String(),
    uuid: t.String(),
  },
  { additionalProperties: false },
)

export const ApiReportListResponseSchema = t.Object(
  { reports: t.Array(ReportV1ReportSchema) },
  { additionalProperties: false },
)

export const ApiSLOCreateResponseSchema = t.Object(
  { message: t.String(), uuid: t.String() },
  { additionalProperties: false },
)

export const SloV00AdvancedOptionsSchema = t.Object(
  { minFailures: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) },
  { additionalProperties: false },
)

export const SloV00LabelSchema = t.Object(
  { key: t.String(), value: t.String() },
  { additionalProperties: false },
)

export const SloV00AlertEnrichmentSchema = t.Object(
  { type: t.String() },
  { additionalProperties: false },
)

export const SloV00AlertingMetadataSchema = t.Object(
  {
    annotations: t.Optional(t.Array(SloV00LabelSchema)),
    enrichments: t.Optional(t.Array(SloV00AlertEnrichmentSchema)),
    labels: t.Optional(t.Array(SloV00LabelSchema)),
  },
  { additionalProperties: false },
)

export const SloV00AlertingSchema = t.Object(
  {
    advancedOptions: t.Optional(SloV00AdvancedOptionsSchema),
    annotations: t.Optional(t.Array(SloV00LabelSchema)),
    fastBurn: t.Optional(SloV00AlertingMetadataSchema),
    labels: t.Optional(t.Array(SloV00LabelSchema)),
    slowBurn: t.Optional(SloV00AlertingMetadataSchema),
  },
  { additionalProperties: false },
)

export const SloV00DestinationDatasourceSchema = t.Object(
  { type: t.Optional(t.String()), uid: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SloV00FolderSchema = t.Object(
  { uid: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SloV00ObjectiveSchema = t.Object(
  { value: t.Number({ format: 'double' }), window: t.String() },
  { additionalProperties: false },
)

export const SloV00MetricDefSchema = t.Object(
  { prometheusMetric: t.String(), type: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SloV00FailureRatioQuerySchema = t.Object(
  {
    failureMetric: SloV00MetricDefSchema,
    groupByLabels: t.Optional(t.Array(t.String())),
    sourceDatasourceUid: t.Optional(t.String()),
    totalMetric: SloV00MetricDefSchema,
  },
  { additionalProperties: false },
)

export const SloV00ThresholdSchema = t.Object(
  {
    operator: t.UnionEnum(['<', '<=', '==', '!=', '>=', '>'], { default: undefined }),
    value: t.Number({ format: 'double' }),
  },
  { additionalProperties: false },
)

export const SloV00FailureThresholdQuerySchema = t.Object(
  {
    failureThresholdExpression: t.String(),
    groupByLabels: t.Optional(t.Array(t.String())),
    sourceDatasourceUid: t.Optional(t.String()),
    threshold: SloV00ThresholdSchema,
  },
  { additionalProperties: false },
)

export const SloV00FreeformQuerySchema = t.Object(
  { query: t.String(), sourceDatasourceUid: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SloV00GrafanaQueriesSchema = t.Object(
  { grafanaQueries: t.Array(t.Record(t.String(), t.Unknown())) },
  { additionalProperties: false },
)

export const SloV00RatioQuerySchema = t.Object(
  {
    groupByLabels: t.Optional(t.Array(t.String())),
    sourceDatasourceUid: t.Optional(t.String()),
    successMetric: SloV00MetricDefSchema,
    totalMetric: SloV00MetricDefSchema,
  },
  { additionalProperties: false },
)

export const SloV00ThresholdQuerySchema = t.Object(
  {
    groupByLabels: t.Optional(t.Array(t.String())),
    sourceDatasourceUid: t.Optional(t.String()),
    threshold: SloV00ThresholdSchema,
    thresholdExpression: t.String(),
  },
  { additionalProperties: false },
)

export const SloV00QuerySchema = t.Object(
  {
    failureRatio: t.Optional(SloV00FailureRatioQuerySchema),
    failureThreshold: t.Optional(SloV00FailureThresholdQuerySchema),
    freeform: t.Optional(SloV00FreeformQuerySchema),
    grafanaQueries: t.Optional(SloV00GrafanaQueriesSchema),
    ratio: t.Optional(SloV00RatioQuerySchema),
    threshold: t.Optional(SloV00ThresholdQuerySchema),
    type: t.UnionEnum(['freeform', 'ratio', 'threshold', 'failureThreshold'], {
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const SloV00DashboardRefSchema = t.Object(
  { UID: t.String() },
  { additionalProperties: false },
)

export const SloV00MaintenanceEventSchema = t.Object(
  { endTimeIso8601: t.Optional(t.String()), name: t.String(), startTimeIso8601: t.String() },
  { additionalProperties: false },
)

export const SloV00StatusSchema = t.Object(
  {
    message: t.Optional(t.String()),
    type: t.UnionEnum(
      ['created', 'creating', 'deleting', 'error', 'unknown', 'updated', 'updating'],
      { default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const SloV00ReadOnlySchema = t.Object(
  {
    allowedActions: t.Optional(t.Array(t.String())),
    creationTimestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    drillDownDashboardRef: t.Optional(SloV00DashboardRefSchema),
    maintenanceEvents: t.Optional(t.Array(SloV00MaintenanceEventSchema)),
    parsesAsRatio: t.Optional(t.Boolean()),
    provenance: t.Optional(t.String()),
    sourceDatasource: t.Optional(SloV00DestinationDatasourceSchema),
    status: t.Optional(SloV00StatusSchema),
  },
  { additionalProperties: false },
)

export const SloV00SloSchema = t.Object(
  {
    alerting: t.Optional(SloV00AlertingSchema),
    customDashboardUid: t.Optional(t.String()),
    description: t.String(),
    destinationDatasource: t.Optional(SloV00DestinationDatasourceSchema),
    folder: t.Optional(SloV00FolderSchema),
    labels: t.Optional(t.Array(SloV00LabelSchema)),
    name: t.String(),
    objectives: t.Array(SloV00ObjectiveSchema),
    query: SloV00QuerySchema,
    readOnly: t.Optional(SloV00ReadOnlySchema),
    searchExpression: t.Optional(t.String()),
    uuid: t.String(),
  },
  { additionalProperties: false },
)

export const ApiSLOListResponseSchema = t.Object(
  { slos: t.Array(SloV00SloSchema) },
  { additionalProperties: false },
)
