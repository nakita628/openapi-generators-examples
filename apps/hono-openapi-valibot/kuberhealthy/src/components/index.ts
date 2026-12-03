import * as v from 'valibot'

export const CheckDetailSchema = v.pipe(
  v.object({
    ok: v.boolean(),
    errors: v.optional(v.array(v.string())),
    consecutiveFailures: v.optional(v.pipe(v.number(), v.integer())),
    runDuration: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Execution time of the last run in nanoseconds'),
      ),
    ),
    namespace: v.optional(v.string()),
    currentUUID: v.optional(v.string()),
    lastRunUnix: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    successCount: v.optional(v.pipe(v.number(), v.integer())),
    failureCount: v.optional(v.pipe(v.number(), v.integer())),
    lastOKUnix: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    lastFailureUnix: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    additionalMetadata: v.optional(v.string()),
    nextRunUnix: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    podName: v.optional(v.string()),
    timeoutSeconds: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    runIntervalSeconds: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  v.metadata({ ref: 'CheckDetail' }),
)

export type CheckDetail = v.InferOutput<typeof CheckDetailSchema>

export const StateSchema = v.pipe(
  v.object({
    OK: v.boolean(),
    Errors: v.array(v.string()),
    CheckDetails: v.record(v.string(), CheckDetailSchema),
    CurrentMaster: v.optional(v.string()),
    Metadata: v.optional(v.record(v.string(), v.string())),
  }),
  v.metadata({ ref: 'State' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const ReportSchema = v.pipe(
  v.object({ errors: v.optional(v.array(v.string())), ok: v.boolean() }),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const EventSummarySchema = v.pipe(
  v.object({
    message: v.string(),
    reason: v.string(),
    type: v.string(),
    lastTimestamp: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  v.metadata({ ref: 'EventSummary' }),
)

export type EventSummary = v.InferOutput<typeof EventSummarySchema>

export const AdmissionReviewSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.string(),
      kind: v.string(),
      request: v.object({}),
      response: v.object({}),
    }),
  ),
  v.metadata({ ref: 'AdmissionReview' }),
)

export type AdmissionReview = v.InferOutput<typeof AdmissionReviewSchema>

export const ConversionReviewSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.string(),
      kind: v.string(),
      request: v.object({}),
      response: v.object({}),
    }),
  ),
  v.metadata({ ref: 'ConversionReview' }),
)

export type ConversionReview = v.InferOutput<typeof ConversionReviewSchema>
