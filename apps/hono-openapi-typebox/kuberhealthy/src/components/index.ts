import { Type, type Static } from 'typebox'

export const CheckDetailSchema = Type.Object(
  {
    ok: Type.Boolean(),
    errors: Type.Optional(Type.Array(Type.String())),
    consecutiveFailures: Type.Optional(Type.Integer()),
    runDuration: Type.Optional(
      Type.Integer({ description: 'Execution time of the last run in nanoseconds' }),
    ),
    namespace: Type.Optional(Type.String()),
    currentUUID: Type.Optional(Type.String()),
    lastRunUnix: Type.Optional(Type.Integer()),
    successCount: Type.Optional(Type.Integer()),
    failureCount: Type.Optional(Type.Integer()),
    lastOKUnix: Type.Optional(Type.Integer()),
    lastFailureUnix: Type.Optional(Type.Integer()),
    additionalMetadata: Type.Optional(Type.String()),
    nextRunUnix: Type.Optional(Type.Integer()),
    podName: Type.Optional(Type.String()),
    timeoutSeconds: Type.Optional(Type.Integer()),
    runIntervalSeconds: Type.Optional(Type.Integer()),
  },
  { ref: 'CheckDetail' },
)

export type CheckDetail = Static<typeof CheckDetailSchema>

export const StateSchema = Type.Object(
  {
    OK: Type.Boolean(),
    Errors: Type.Array(Type.String()),
    CheckDetails: Type.Record(Type.String(), CheckDetailSchema),
    CurrentMaster: Type.Optional(Type.String()),
    Metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const ReportSchema = Type.Object(
  { errors: Type.Optional(Type.Array(Type.String())), ok: Type.Boolean() },
  { ref: 'Report' },
)

export type Report = Static<typeof ReportSchema>

export const EventSummarySchema = Type.Object(
  {
    message: Type.String(),
    reason: Type.String(),
    type: Type.String(),
    lastTimestamp: Type.Optional(Type.Integer()),
  },
  { ref: 'EventSummary' },
)

export type EventSummary = Static<typeof EventSummarySchema>

export const AdmissionReviewSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String()),
    request: Type.Optional(Type.Object({})),
    response: Type.Optional(Type.Object({})),
  },
  { ref: 'AdmissionReview' },
)

export type AdmissionReview = Static<typeof AdmissionReviewSchema>

export const ConversionReviewSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String()),
    request: Type.Optional(Type.Object({})),
    response: Type.Optional(Type.Object({})),
  },
  { ref: 'ConversionReview' },
)

export type ConversionReview = Static<typeof ConversionReviewSchema>
