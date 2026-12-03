import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CheckDetailSchema = z.object({
  ok: z.boolean(),
  errors: z.array(z.string()).exactOptional(),
  consecutiveFailures: z.int().exactOptional(),
  runDuration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Execution time of the last run in nanoseconds' })
    .exactOptional(),
  namespace: z.string().exactOptional(),
  currentUUID: z.string().exactOptional(),
  lastRunUnix: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  successCount: z.int().exactOptional(),
  failureCount: z.int().exactOptional(),
  lastOKUnix: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastFailureUnix: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  additionalMetadata: z.string().exactOptional(),
  nextRunUnix: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  podName: z.string().exactOptional(),
  timeoutSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  runIntervalSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CheckDetail = z.infer<typeof CheckDetailSchema>

export const StateSchema = z.object({
  OK: z.boolean(),
  Errors: z.array(z.string()),
  CheckDetails: z.record(z.string(), CheckDetailSchema),
  CurrentMaster: z.string().exactOptional(),
  Metadata: z.record(z.string(), z.string()).exactOptional(),
})

export type State = z.infer<typeof StateSchema>

export const ReportSchema = z.object({
  errors: z.array(z.string()).exactOptional(),
  ok: z.boolean(),
})

export type Report = z.infer<typeof ReportSchema>

export const EventSummarySchema = z.object({
  message: z.string(),
  reason: z.string(),
  type: z.string(),
  lastTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type EventSummary = z.infer<typeof EventSummarySchema>

export const AdmissionReviewSchema = z.object({
  apiVersion: z.string().exactOptional(),
  kind: z.string().exactOptional(),
  request: z.object({}).exactOptional(),
  response: z.object({}).exactOptional(),
})

export type AdmissionReview = z.infer<typeof AdmissionReviewSchema>

export const ConversionReviewSchema = z.object({
  apiVersion: z.string().exactOptional(),
  kind: z.string().exactOptional(),
  request: z.object({}).exactOptional(),
  response: z.object({}).exactOptional(),
})

export type ConversionReview = z.infer<typeof ConversionReviewSchema>

export const getMetricsHandler = defineHandler({})

export const getHealthzHandler = defineHandler({})

export const getJsonHandler = defineHandler({
  query: z.object({ namespace: z.string().exactOptional() }),
  response: StateSchema,
})

export const getApiEventsHandler = defineHandler({
  query: z.object({ namespace: z.string(), healthcheck: z.string() }),
  response: z.array(EventSummarySchema),
})

export const getApiLogsHandler = defineHandler({
  query: z.object({
    namespace: z.string(),
    healthcheck: z.string(),
    pod: z.string(),
    format: z.literal('text'),
  }),
})

export const getApiLogsStreamHandler = defineHandler({
  query: z.object({ namespace: z.string(), healthcheck: z.string(), pod: z.string() }),
})

export const postApiRunHandler = defineHandler({
  query: z.object({ namespace: z.string(), healthcheck: z.string() }),
})

export const getOpenapiYamlHandler = defineHandler({})

export const getOpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const postCheckHandler = defineHandler({
  header: z.object({ 'kh-run-uuid': z.string() }),
  json: ReportSchema,
})

export const getHandler = defineHandler({})
