import { t, type UnwrapSchema } from 'elysia'

export const ViolationEventsStarttimeEndtimeModel = {
  ListViolationEventsQuery: t.Object({
    startTime: t.Date(),
    endTime: t.Date(),
    thingName: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    securityProfileName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
    behaviorCriteriaType: t.Optional(
      t.UnionEnum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'], { default: undefined }),
    ),
    listSuppressedAlerts: t.Optional(t.Boolean()),
    verificationState: t.Optional(
      t.UnionEnum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'], {
        default: undefined,
      }),
    ),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListViolationEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ViolationEventsStarttimeEndtimeModel = {
  [k in keyof typeof ViolationEventsStarttimeEndtimeModel]: UnwrapSchema<
    (typeof ViolationEventsStarttimeEndtimeModel)[k]
  >
}
