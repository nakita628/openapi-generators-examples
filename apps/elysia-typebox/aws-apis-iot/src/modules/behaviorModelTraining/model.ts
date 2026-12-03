import { t, type UnwrapSchema } from 'elysia'

export const BehaviorModelTrainingModel = {
  GetBehaviorModelTrainingSummariesQuery: t.Object({
    securityProfileName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
    nextToken: t.Optional(t.String()),
  }),
  GetBehaviorModelTrainingSummariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type BehaviorModelTrainingModel = {
  [k in keyof typeof BehaviorModelTrainingModel]: UnwrapSchema<
    (typeof BehaviorModelTrainingModel)[k]
  >
}
