import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'CheckDetail' })

export type CheckDetail = typeof CheckDetailSchema.infer

export const StateSchema = type({
  OK: 'boolean',
  Errors: 'string[]',
  CheckDetails: type({ '[string]': CheckDetailSchema }),
  'CurrentMaster?': 'string',
  'Metadata?': type({ '[string]': 'string' }),
}).configure({ ref: 'State' })

export type State = typeof StateSchema.infer

export const ReportSchema = type({ 'errors?': 'string[]', ok: 'boolean' }).configure({
  ref: 'Report',
})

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
}).configure({ ref: 'EventSummary' })

export type EventSummary = typeof EventSummarySchema.infer

export const AdmissionReviewSchema = type({
  'apiVersion?': 'string',
  'kind?': 'string',
  'request?': type({}),
  'response?': type({}),
}).configure({ ref: 'AdmissionReview' })

export type AdmissionReview = typeof AdmissionReviewSchema.infer

export const ConversionReviewSchema = type({
  'apiVersion?': 'string',
  'kind?': 'string',
  'request?': type({}),
  'response?': type({}),
}).configure({ ref: 'ConversionReview' })

export type ConversionReview = typeof ConversionReviewSchema.infer
