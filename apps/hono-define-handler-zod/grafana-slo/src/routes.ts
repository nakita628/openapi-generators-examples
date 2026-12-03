import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiErrorResponseSchema = z.strictObject({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  error: z.string(),
})

export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>

export const ApiReportCreateResponseSchema = z.strictObject({
  message: z.string(),
  uuid: z.string(),
})

export type ApiReportCreateResponse = z.infer<typeof ApiReportCreateResponseSchema>

export const ReportV1LabelSchema = z.strictObject({ key: z.string(), value: z.string() })

export type ReportV1Label = z.infer<typeof ReportV1LabelSchema>

export const ReportV1ReportSloSchema = z.strictObject({ sloUuid: z.string() })

export type ReportV1ReportSlo = z.infer<typeof ReportV1ReportSloSchema>

export const ReportV1ReportDefinitionSloListSchema = z.strictObject({
  slos: z.array(ReportV1ReportSloSchema),
})

export type ReportV1ReportDefinitionSloList = z.infer<typeof ReportV1ReportDefinitionSloListSchema>

export const ReportV1ReportSchema = z.strictObject({
  description: z.string(),
  labels: z.array(ReportV1LabelSchema).exactOptional(),
  name: z.string(),
  reportDefinition: ReportV1ReportDefinitionSloListSchema,
  timeSpan: z.string(),
  uuid: z.string(),
})

export type ReportV1Report = z.infer<typeof ReportV1ReportSchema>

export const ApiReportListResponseSchema = z.strictObject({
  reports: z.array(ReportV1ReportSchema),
})

export type ApiReportListResponse = z.infer<typeof ApiReportListResponseSchema>

export const ApiSLOCreateResponseSchema = z.strictObject({ message: z.string(), uuid: z.string() })

export type ApiSLOCreateResponse = z.infer<typeof ApiSLOCreateResponseSchema>

export const SloV00AdvancedOptionsSchema = z.strictObject({
  minFailures: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SloV00AdvancedOptions = z.infer<typeof SloV00AdvancedOptionsSchema>

export const SloV00LabelSchema = z.strictObject({ key: z.string(), value: z.string() })

export type SloV00Label = z.infer<typeof SloV00LabelSchema>

export const SloV00AlertEnrichmentSchema = z.strictObject({ type: z.string() })

export type SloV00AlertEnrichment = z.infer<typeof SloV00AlertEnrichmentSchema>

export const SloV00AlertingMetadataSchema = z.strictObject({
  annotations: z.array(SloV00LabelSchema).exactOptional(),
  enrichments: z.array(SloV00AlertEnrichmentSchema).exactOptional(),
  labels: z.array(SloV00LabelSchema).exactOptional(),
})

export type SloV00AlertingMetadata = z.infer<typeof SloV00AlertingMetadataSchema>

export const SloV00AlertingSchema = z.strictObject({
  advancedOptions: SloV00AdvancedOptionsSchema.exactOptional(),
  annotations: z.array(SloV00LabelSchema).exactOptional(),
  fastBurn: SloV00AlertingMetadataSchema.exactOptional(),
  labels: z.array(SloV00LabelSchema).exactOptional(),
  slowBurn: SloV00AlertingMetadataSchema.exactOptional(),
})

export type SloV00Alerting = z.infer<typeof SloV00AlertingSchema>

export const SloV00DestinationDatasourceSchema = z.strictObject({
  type: z.string().exactOptional(),
  uid: z.string().exactOptional(),
})

export type SloV00DestinationDatasource = z.infer<typeof SloV00DestinationDatasourceSchema>

export const SloV00FolderSchema = z.strictObject({ uid: z.string().exactOptional() })

export type SloV00Folder = z.infer<typeof SloV00FolderSchema>

export const SloV00ObjectiveSchema = z.strictObject({ value: z.number(), window: z.string() })

export type SloV00Objective = z.infer<typeof SloV00ObjectiveSchema>

export const SloV00MetricDefSchema = z.strictObject({
  prometheusMetric: z.string(),
  type: z.string().exactOptional(),
})

export type SloV00MetricDef = z.infer<typeof SloV00MetricDefSchema>

export const SloV00FailureRatioQuerySchema = z.strictObject({
  failureMetric: SloV00MetricDefSchema,
  groupByLabels: z.array(z.string()).exactOptional(),
  sourceDatasourceUid: z.string().exactOptional(),
  totalMetric: SloV00MetricDefSchema,
})

export type SloV00FailureRatioQuery = z.infer<typeof SloV00FailureRatioQuerySchema>

export const SloV00ThresholdSchema = z.strictObject({
  operator: z.enum(['<', '<=', '==', '!=', '>=', '>']),
  value: z.number(),
})

export type SloV00Threshold = z.infer<typeof SloV00ThresholdSchema>

export const SloV00FailureThresholdQuerySchema = z.strictObject({
  failureThresholdExpression: z.string(),
  groupByLabels: z.array(z.string()).exactOptional(),
  sourceDatasourceUid: z.string().exactOptional(),
  threshold: SloV00ThresholdSchema,
})

export type SloV00FailureThresholdQuery = z.infer<typeof SloV00FailureThresholdQuerySchema>

export const SloV00FreeformQuerySchema = z.strictObject({
  query: z.string(),
  sourceDatasourceUid: z.string().exactOptional(),
})

export type SloV00FreeformQuery = z.infer<typeof SloV00FreeformQuerySchema>

export const SloV00GrafanaQueriesSchema = z.strictObject({
  grafanaQueries: z.array(z.record(z.string(), z.any())),
})

export type SloV00GrafanaQueries = z.infer<typeof SloV00GrafanaQueriesSchema>

export const SloV00RatioQuerySchema = z.strictObject({
  groupByLabels: z.array(z.string()).exactOptional(),
  sourceDatasourceUid: z.string().exactOptional(),
  successMetric: SloV00MetricDefSchema,
  totalMetric: SloV00MetricDefSchema,
})

export type SloV00RatioQuery = z.infer<typeof SloV00RatioQuerySchema>

export const SloV00ThresholdQuerySchema = z.strictObject({
  groupByLabels: z.array(z.string()).exactOptional(),
  sourceDatasourceUid: z.string().exactOptional(),
  threshold: SloV00ThresholdSchema,
  thresholdExpression: z.string(),
})

export type SloV00ThresholdQuery = z.infer<typeof SloV00ThresholdQuerySchema>

export const SloV00QuerySchema = z.strictObject({
  failureRatio: SloV00FailureRatioQuerySchema.exactOptional(),
  failureThreshold: SloV00FailureThresholdQuerySchema.exactOptional(),
  freeform: SloV00FreeformQuerySchema.exactOptional(),
  grafanaQueries: SloV00GrafanaQueriesSchema.exactOptional(),
  ratio: SloV00RatioQuerySchema.exactOptional(),
  threshold: SloV00ThresholdQuerySchema.exactOptional(),
  type: z.enum(['freeform', 'ratio', 'threshold', 'failureThreshold']),
})

export type SloV00Query = z.infer<typeof SloV00QuerySchema>

export const SloV00DashboardRefSchema = z.strictObject({ UID: z.string() })

export type SloV00DashboardRef = z.infer<typeof SloV00DashboardRefSchema>

export const SloV00MaintenanceEventSchema = z.strictObject({
  endTimeIso8601: z.string().exactOptional(),
  name: z.string(),
  startTimeIso8601: z.string(),
})

export type SloV00MaintenanceEvent = z.infer<typeof SloV00MaintenanceEventSchema>

export const SloV00StatusSchema = z.strictObject({
  message: z.string().exactOptional(),
  type: z.enum(['created', 'creating', 'deleting', 'error', 'unknown', 'updated', 'updating']),
})

export type SloV00Status = z.infer<typeof SloV00StatusSchema>

export const SloV00ReadOnlySchema = z.strictObject({
  allowedActions: z.array(z.string()).exactOptional(),
  creationTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  drillDownDashboardRef: SloV00DashboardRefSchema.exactOptional(),
  maintenanceEvents: z.array(SloV00MaintenanceEventSchema).exactOptional(),
  parsesAsRatio: z.boolean().exactOptional(),
  provenance: z.string().exactOptional(),
  sourceDatasource: SloV00DestinationDatasourceSchema.exactOptional(),
  status: SloV00StatusSchema.exactOptional(),
})

export type SloV00ReadOnly = z.infer<typeof SloV00ReadOnlySchema>

export const SloV00SloSchema = z.strictObject({
  alerting: SloV00AlertingSchema.exactOptional(),
  customDashboardUid: z.string().exactOptional(),
  description: z.string(),
  destinationDatasource: SloV00DestinationDatasourceSchema.exactOptional(),
  folder: SloV00FolderSchema.exactOptional(),
  labels: z.array(SloV00LabelSchema).exactOptional(),
  name: z.string(),
  objectives: z.array(SloV00ObjectiveSchema),
  query: SloV00QuerySchema,
  readOnly: SloV00ReadOnlySchema.exactOptional(),
  searchExpression: z.string().exactOptional(),
  uuid: z.string(),
})

export type SloV00Slo = z.infer<typeof SloV00SloSchema>

export const ApiSLOListResponseSchema = z.strictObject({ slos: z.array(SloV00SloSchema) })

export type ApiSLOListResponse = z.infer<typeof ApiSLOListResponseSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getV1ReportHandler = defineHandler({ response: ApiReportListResponseSchema })

export const postV1ReportHandler = defineHandler({
  json: ReportV1ReportSchema,
  response: ApiReportCreateResponseSchema,
})

export const getV1ReportIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ReportV1ReportSchema,
})

export const putV1ReportIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ReportV1ReportSchema,
})

export const deleteV1ReportIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1SloHandler = defineHandler({ response: ApiSLOListResponseSchema })

export const postV1SloHandler = defineHandler({
  json: SloV00SloSchema,
  response: ApiSLOCreateResponseSchema,
})

export const getV1SloIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SloV00SloSchema,
})

export const putV1SloIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SloV00SloSchema,
})

export const deleteV1SloIdHandler = defineHandler({ param: z.object({ id: z.string() }) })
