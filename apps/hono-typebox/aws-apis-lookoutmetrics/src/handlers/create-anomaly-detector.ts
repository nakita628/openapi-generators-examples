import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema, FrequencySchema } from '../components'

export const createAnomalyDetectorHandler = new Hono().post(
  '/CreateAnomalyDetector',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      AnomalyDetectorName: Type.String({
        pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
        minLength: 1,
        maxLength: 63,
        description: 'The name of the detector.',
      }),
      AnomalyDetectorDescription: Type.Optional(
        Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 256,
          description: 'A description of the detector.',
        }),
      ),
      AnomalyDetectorConfig: Type.Object(
        {
          AnomalyDetectorFrequency: Type.Optional(
            Type.Intersect([
              FrequencySchema,
              Type.Any({
                description: 'The frequency at which the detector analyzes its source data.',
              }),
            ]),
          ),
        },
        { description: "Contains information about a detector's configuration." },
      ),
      KmsKeyArn: Type.Optional(
        Type.String({
          pattern:
            'arn:aws.*:kms:.*:[0-9]{12}:key/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
          minLength: 20,
          maxLength: 2048,
          description: 'The ARN of the KMS key to use to encrypt your data.',
        }),
      ),
      Tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 50,
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
