import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiErrorResponseSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  error: 'string',
  '+': 'reject',
})

export type ApiErrorResponse = typeof ApiErrorResponseSchema.infer

export const ApiReportCreateResponseSchema = type({
  message: 'string',
  uuid: 'string',
  '+': 'reject',
})

export type ApiReportCreateResponse = typeof ApiReportCreateResponseSchema.infer

export const ReportV1LabelSchema = type({ key: 'string', value: 'string', '+': 'reject' })

export type ReportV1Label = typeof ReportV1LabelSchema.infer

export const ReportV1ReportSloSchema = type({ sloUuid: 'string', '+': 'reject' })

export type ReportV1ReportSlo = typeof ReportV1ReportSloSchema.infer

export const ReportV1ReportDefinitionSloListSchema = type({
  slos: type(ReportV1ReportSloSchema).array(),
  '+': 'reject',
})

export type ReportV1ReportDefinitionSloList = typeof ReportV1ReportDefinitionSloListSchema.infer

export const ReportV1ReportSchema = type({
  description: 'string',
  'labels?': type(ReportV1LabelSchema).array(),
  name: 'string',
  reportDefinition: ReportV1ReportDefinitionSloListSchema,
  timeSpan: 'string',
  uuid: 'string',
  '+': 'reject',
})

export type ReportV1Report = typeof ReportV1ReportSchema.infer

export const ApiReportListResponseSchema = type({
  reports: type(ReportV1ReportSchema).array(),
  '+': 'reject',
})

export type ApiReportListResponse = typeof ApiReportListResponseSchema.infer

export const ApiSLOCreateResponseSchema = type({ message: 'string', uuid: 'string', '+': 'reject' })

export type ApiSLOCreateResponse = typeof ApiSLOCreateResponseSchema.infer

export const SloV00AdvancedOptionsSchema = type({
  'minFailures?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type SloV00AdvancedOptions = typeof SloV00AdvancedOptionsSchema.infer

export const SloV00LabelSchema = type({ key: 'string', value: 'string', '+': 'reject' })

export type SloV00Label = typeof SloV00LabelSchema.infer

export const SloV00AlertEnrichmentSchema = type({ type: 'string', '+': 'reject' })

export type SloV00AlertEnrichment = typeof SloV00AlertEnrichmentSchema.infer

export const SloV00AlertingMetadataSchema = type({
  'annotations?': type(SloV00LabelSchema).array(),
  'enrichments?': type(SloV00AlertEnrichmentSchema).array(),
  'labels?': type(SloV00LabelSchema).array(),
  '+': 'reject',
})

export type SloV00AlertingMetadata = typeof SloV00AlertingMetadataSchema.infer

export const SloV00AlertingSchema = type({
  'advancedOptions?': SloV00AdvancedOptionsSchema,
  'annotations?': type(SloV00LabelSchema).array(),
  'fastBurn?': SloV00AlertingMetadataSchema,
  'labels?': type(SloV00LabelSchema).array(),
  'slowBurn?': SloV00AlertingMetadataSchema,
  '+': 'reject',
})

export type SloV00Alerting = typeof SloV00AlertingSchema.infer

export const SloV00DestinationDatasourceSchema = type({
  'type?': 'string',
  'uid?': 'string',
  '+': 'reject',
})

export type SloV00DestinationDatasource = typeof SloV00DestinationDatasourceSchema.infer

export const SloV00FolderSchema = type({ 'uid?': 'string', '+': 'reject' })

export type SloV00Folder = typeof SloV00FolderSchema.infer

export const SloV00ObjectiveSchema = type({ value: 'number', window: 'string', '+': 'reject' })

export type SloV00Objective = typeof SloV00ObjectiveSchema.infer

export const SloV00MetricDefSchema = type({
  prometheusMetric: 'string',
  'type?': 'string',
  '+': 'reject',
})

export type SloV00MetricDef = typeof SloV00MetricDefSchema.infer

export const SloV00FailureRatioQuerySchema = type({
  failureMetric: SloV00MetricDefSchema,
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  totalMetric: SloV00MetricDefSchema,
  '+': 'reject',
})

export type SloV00FailureRatioQuery = typeof SloV00FailureRatioQuerySchema.infer

export const SloV00ThresholdSchema = type({
  operator: "'<' | '<=' | '==' | '!=' | '>=' | '>'",
  value: 'number',
  '+': 'reject',
})

export type SloV00Threshold = typeof SloV00ThresholdSchema.infer

export const SloV00FailureThresholdQuerySchema = type({
  failureThresholdExpression: 'string',
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  threshold: SloV00ThresholdSchema,
  '+': 'reject',
})

export type SloV00FailureThresholdQuery = typeof SloV00FailureThresholdQuerySchema.infer

export const SloV00FreeformQuerySchema = type({
  query: 'string',
  'sourceDatasourceUid?': 'string',
  '+': 'reject',
})

export type SloV00FreeformQuery = typeof SloV00FreeformQuerySchema.infer

export const SloV00GrafanaQueriesSchema = type({
  grafanaQueries: type(type({ '[string]': 'unknown' })).array(),
  '+': 'reject',
})

export type SloV00GrafanaQueries = typeof SloV00GrafanaQueriesSchema.infer

export const SloV00RatioQuerySchema = type({
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  successMetric: SloV00MetricDefSchema,
  totalMetric: SloV00MetricDefSchema,
  '+': 'reject',
})

export type SloV00RatioQuery = typeof SloV00RatioQuerySchema.infer

export const SloV00ThresholdQuerySchema = type({
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  threshold: SloV00ThresholdSchema,
  thresholdExpression: 'string',
  '+': 'reject',
})

export type SloV00ThresholdQuery = typeof SloV00ThresholdQuerySchema.infer

export const SloV00QuerySchema = type({
  'failureRatio?': SloV00FailureRatioQuerySchema,
  'failureThreshold?': SloV00FailureThresholdQuerySchema,
  'freeform?': SloV00FreeformQuerySchema,
  'grafanaQueries?': SloV00GrafanaQueriesSchema,
  'ratio?': SloV00RatioQuerySchema,
  'threshold?': SloV00ThresholdQuerySchema,
  type: "'freeform' | 'ratio' | 'threshold' | 'failureThreshold'",
  '+': 'reject',
})

export type SloV00Query = typeof SloV00QuerySchema.infer

export const SloV00DashboardRefSchema = type({ UID: 'string', '+': 'reject' })

export type SloV00DashboardRef = typeof SloV00DashboardRefSchema.infer

export const SloV00MaintenanceEventSchema = type({
  'endTimeIso8601?': 'string',
  name: 'string',
  startTimeIso8601: 'string',
  '+': 'reject',
})

export type SloV00MaintenanceEvent = typeof SloV00MaintenanceEventSchema.infer

export const SloV00StatusSchema = type({
  'message?': 'string',
  type: "'created' | 'creating' | 'deleting' | 'error' | 'unknown' | 'updated' | 'updating'",
  '+': 'reject',
})

export type SloV00Status = typeof SloV00StatusSchema.infer

export const SloV00ReadOnlySchema = type({
  'allowedActions?': 'string[]',
  creationTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'drillDownDashboardRef?': SloV00DashboardRefSchema,
  'maintenanceEvents?': type(SloV00MaintenanceEventSchema).array(),
  'parsesAsRatio?': 'boolean',
  'provenance?': 'string',
  'sourceDatasource?': SloV00DestinationDatasourceSchema,
  'status?': SloV00StatusSchema,
  '+': 'reject',
})

export type SloV00ReadOnly = typeof SloV00ReadOnlySchema.infer

export const SloV00SloSchema = type({
  'alerting?': SloV00AlertingSchema,
  'customDashboardUid?': 'string',
  description: 'string',
  'destinationDatasource?': SloV00DestinationDatasourceSchema,
  'folder?': SloV00FolderSchema,
  'labels?': type(SloV00LabelSchema).array(),
  name: 'string',
  objectives: type(SloV00ObjectiveSchema).array(),
  query: SloV00QuerySchema,
  'readOnly?': SloV00ReadOnlySchema,
  'searchExpression?': 'string',
  uuid: 'string',
  '+': 'reject',
})

export type SloV00Slo = typeof SloV00SloSchema.infer

export const ApiSLOListResponseSchema = type({ slos: type(SloV00SloSchema).array(), '+': 'reject' })

export type ApiSLOListResponse = typeof ApiSLOListResponseSchema.infer

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getV1ReportHandler = defineHandler({
  response: { '~standard': ApiReportListResponseSchema['~standard'] },
})

export const postV1ReportHandler = defineHandler({
  json: { '~standard': ReportV1ReportSchema['~standard'] },
  response: { '~standard': ApiReportCreateResponseSchema['~standard'] },
})

export const getV1ReportIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ReportV1ReportSchema['~standard'] },
})

export const putV1ReportIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ReportV1ReportSchema['~standard'] },
})

export const deleteV1ReportIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1SloHandler = defineHandler({
  response: { '~standard': ApiSLOListResponseSchema['~standard'] },
})

export const postV1SloHandler = defineHandler({
  json: { '~standard': SloV00SloSchema['~standard'] },
  response: { '~standard': ApiSLOCreateResponseSchema['~standard'] },
})

export const getV1SloIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SloV00SloSchema['~standard'] },
})

export const putV1SloIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SloV00SloSchema['~standard'] },
})

export const deleteV1SloIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})
