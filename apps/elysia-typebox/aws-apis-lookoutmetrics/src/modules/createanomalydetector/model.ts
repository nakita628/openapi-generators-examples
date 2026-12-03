import { t, type UnwrapSchema } from 'elysia'
import { FrequencySchema, TagValueSchema } from '../../components/schemas'

export const CreateanomalydetectorModel = {
  CreateAnomalyDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAnomalyDetectorBody: t.Object({
    AnomalyDetectorName: t.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
      minLength: 1,
      maxLength: 63,
      description: 'The name of the detector.',
    }),
    AnomalyDetectorDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 256,
        description: 'A description of the detector.',
      }),
    ),
    AnomalyDetectorConfig: t.Object(
      { AnomalyDetectorFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])) },
      { description: "Contains information about a detector's configuration." },
    ),
    KmsKeyArn: t.Optional(
      t.String({
        pattern:
          'arn:aws.*:kms:.*:[0-9]{12}:key/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
        minLength: 20,
        maxLength: 2048,
        description: 'The ARN of the KMS key to use to encrypt your data.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
      }),
    ),
  }),
} as const

export type CreateanomalydetectorModel = {
  [k in keyof typeof CreateanomalydetectorModel]: UnwrapSchema<
    (typeof CreateanomalydetectorModel)[k]
  >
}
