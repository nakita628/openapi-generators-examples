import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CheckDetailSchema = type({
  ok: 'boolean',
  'errors?': 'string[]',
  'consecutiveFailures?': 'number.integer',
  'runDuration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Execution time of the last run in nanoseconds'),
  'namespace?': 'string',
  'currentUUID?': 'string',
  'lastRunUnix?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'successCount?': 'number.integer',
  'failureCount?': 'number.integer',
  'lastOKUnix?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastFailureUnix?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'additionalMetadata?': 'string',
  'nextRunUnix?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'podName?': 'string',
  'timeoutSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'runIntervalSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type CheckDetail = typeof CheckDetailSchema.infer

export const StateSchema = type({
  OK: 'boolean',
  Errors: 'string[]',
  CheckDetails: type({ '[string]': CheckDetailSchema }),
  'CurrentMaster?': 'string',
  'Metadata?': type({ '[string]': 'string' }),
})

export type State = typeof StateSchema.infer

export const ReportSchema = type({ 'errors?': 'string[]', ok: 'boolean' })

export type Report = typeof ReportSchema.infer

export const EventSummarySchema = type({
  message: 'string',
  reason: 'string',
  type: 'string',
  'lastTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type EventSummary = typeof EventSummarySchema.infer

export const AdmissionReviewSchema = type({
  'apiVersion?': 'string',
  'kind?': 'string',
  'request?': type({}),
  'response?': type({}),
})

export type AdmissionReview = typeof AdmissionReviewSchema.infer

export const ConversionReviewSchema = type({
  'apiVersion?': 'string',
  'kind?': 'string',
  'request?': type({}),
  'response?': type({}),
})

export type ConversionReview = typeof ConversionReviewSchema.infer

export const getMetricsHandler = defineHandler({})

export const getHealthzHandler = defineHandler({})

export const getJsonHandler = defineHandler({
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: { '~standard': StateSchema['~standard'] },
})

export const getApiEventsHandler = defineHandler({
  query: { '~standard': type({ namespace: 'string', healthcheck: 'string' })['~standard'] },
  response: { '~standard': type(EventSummarySchema).array()['~standard'] },
})

export const getApiLogsHandler = defineHandler({
  query: {
    '~standard': type({
      namespace: 'string',
      healthcheck: 'string',
      pod: 'string',
      format: "'text'",
    })['~standard'],
  },
})

export const getApiLogsStreamHandler = defineHandler({
  query: {
    '~standard': type({ namespace: 'string', healthcheck: 'string', pod: 'string' })['~standard'],
  },
})

export const postApiRunHandler = defineHandler({
  query: { '~standard': type({ namespace: 'string', healthcheck: 'string' })['~standard'] },
})

export const getOpenapiYamlHandler = defineHandler({})

export const getOpenapiJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postCheckHandler = defineHandler({
  header: { '~standard': type({ 'kh-run-uuid': 'string' })['~standard'] },
  json: { '~standard': ReportSchema['~standard'] },
})

export const getHandler = defineHandler({})
