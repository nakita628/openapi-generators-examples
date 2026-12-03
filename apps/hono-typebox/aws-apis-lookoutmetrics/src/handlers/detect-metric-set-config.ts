import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AutoDetectionS3SourceConfigSchema } from '../components'

export const detectMetricSetConfigHandler = new Hono().post(
  '/DetectMetricSetConfig',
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
        description: 'An anomaly detector ARN.',
      }),
      AutoDetectionMetricSource: Type.Object(
        {
          S3SourceConfig: Type.Optional(
            Type.Intersect([
              AutoDetectionS3SourceConfigSchema,
              Type.Any({ description: "The source's source config." }),
            ]),
          ),
        },
        { description: 'An auto detection metric source.' },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
