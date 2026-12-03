import { t, type UnwrapSchema } from 'elysia'

export const GetanomalygroupModel = {
  GetAnomalyGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAnomalyGroupBody: t.Object({
    AnomalyGroupId: t.String({
      pattern: '[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
      maxLength: 63,
      description: 'The ID of the anomaly group.',
    }),
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
    }),
  }),
} as const

export type GetanomalygroupModel = {
  [k in keyof typeof GetanomalygroupModel]: UnwrapSchema<(typeof GetanomalygroupModel)[k]>
}
