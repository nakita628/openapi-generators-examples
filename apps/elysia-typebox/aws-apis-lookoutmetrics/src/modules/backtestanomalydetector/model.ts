import { t, type UnwrapSchema } from 'elysia'

export const BacktestanomalydetectorModel = {
  BackTestAnomalyDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BackTestAnomalyDetectorBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
    }),
  }),
} as const

export type BacktestanomalydetectorModel = {
  [k in keyof typeof BacktestanomalydetectorModel]: UnwrapSchema<
    (typeof BacktestanomalydetectorModel)[k]
  >
}
