import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FrequencySchema } from '../components'

export const updateAnomalyDetectorHandler = new Hono().post(
  '/UpdateAnomalyDetector',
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
      AnomalyDetectorArn: Type.String({
        pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
        maxLength: 256,
        description: 'The ARN of the detector to update.',
      }),
      KmsKeyArn: Type.Optional(
        Type.String({
          pattern:
            'arn:aws.*:kms:.*:[0-9]{12}:key/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
          minLength: 20,
          maxLength: 2048,
          description: 'The Amazon Resource Name (ARN) of an AWS KMS encryption key.',
        }),
      ),
      AnomalyDetectorDescription: Type.Optional(
        Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 256,
          description: 'The updated detector description.',
        }),
      ),
      AnomalyDetectorConfig: Type.Optional(
        Type.Object(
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
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
