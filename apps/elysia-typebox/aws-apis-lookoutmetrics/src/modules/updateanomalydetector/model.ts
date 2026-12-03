import { t, type UnwrapSchema } from 'elysia'
import { FrequencySchema } from '../../components/schemas'

export const UpdateanomalydetectorModel = {
  UpdateAnomalyDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAnomalyDetectorBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the detector to update.',
    }),
    KmsKeyArn: t.Optional(
      t.String({
        pattern:
          'arn:aws.*:kms:.*:[0-9]{12}:key/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
        minLength: 20,
        maxLength: 2048,
        description: 'The Amazon Resource Name (ARN) of an AWS KMS encryption key.',
      }),
    ),
    AnomalyDetectorDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 256,
        description: 'The updated detector description.',
      }),
    ),
    AnomalyDetectorConfig: t.Optional(
      t.Object(
        { AnomalyDetectorFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])) },
        { description: "Contains information about a detector's configuration." },
      ),
    ),
  }),
} as const

export type UpdateanomalydetectorModel = {
  [k in keyof typeof UpdateanomalydetectorModel]: UnwrapSchema<
    (typeof UpdateanomalydetectorModel)[k]
  >
}
