import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const describeAnomalyDetectorHandler = new Hono().post(
  '/DescribeAnomalyDetector',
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
        description: 'The ARN of the detector to describe.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
