import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MetricDatumSchema } from '../components'

export const metricsHandler = new Hono().post(
  '/metrics/environments/:EnvironmentName',
  tbValidator(
    'param',
    Type.Object({
      EnvironmentName: Type.String({
        pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$',
        minLength: 1,
        maxLength: 80,
      }),
    }),
  ),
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
      MetricData: Type.Array(MetricDatumSchema, {
        description:
          ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
