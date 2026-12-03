import { t, type UnwrapSchema } from 'elysia'

export const ActivateanomalydetectorModel = {
  ActivateAnomalyDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ActivateAnomalyDetectorBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the anomaly detector.',
    }),
  }),
} as const

export type ActivateanomalydetectorModel = {
  [k in keyof typeof ActivateanomalydetectorModel]: UnwrapSchema<
    (typeof ActivateanomalydetectorModel)[k]
  >
}
