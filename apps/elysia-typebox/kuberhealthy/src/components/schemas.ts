import { t } from 'elysia'

export const CheckDetailSchema = t.Object({
  ok: t.Boolean(),
  errors: t.Optional(t.Array(t.String())),
  consecutiveFailures: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  runDuration: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Execution time of the last run in nanoseconds',
    }),
  ),
  namespace: t.Optional(t.String()),
  currentUUID: t.Optional(t.String()),
  lastRunUnix: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  successCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  failureCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lastOKUnix: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastFailureUnix: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  additionalMetadata: t.Optional(t.String()),
  nextRunUnix: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  podName: t.Optional(t.String()),
  timeoutSeconds: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  runIntervalSeconds: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const StateSchema = t.Object({
  OK: t.Boolean(),
  Errors: t.Array(t.String()),
  CheckDetails: t.Record(t.String(), CheckDetailSchema),
  CurrentMaster: t.Optional(t.String()),
  Metadata: t.Optional(t.Record(t.String(), t.String())),
})

export const ReportSchema = t.Object({ errors: t.Optional(t.Array(t.String())), ok: t.Boolean() })

export const EventSummarySchema = t.Object({
  message: t.String(),
  reason: t.String(),
  type: t.String(),
  lastTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AdmissionReviewSchema = t.Object({
  apiVersion: t.Optional(t.String()),
  kind: t.Optional(t.String()),
  request: t.Optional(t.Object({})),
  response: t.Optional(t.Object({})),
})

export const ConversionReviewSchema = t.Object({
  apiVersion: t.Optional(t.String()),
  kind: t.Optional(t.String()),
  request: t.Optional(t.Object({})),
  response: t.Optional(t.Object({})),
})
