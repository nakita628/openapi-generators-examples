import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  PublishMetricsOutputSchema,
  MetricDatumSchema,
} from '../components'

export const metricsHandler = new Hono().post(
  '/metrics/environments/:EnvironmentName',
  describeRoute({
    operationId: 'PublishMetrics',
    description:
      ' <b>Internal only</b>. Publishes environment health metrics to Amazon CloudWatch.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PublishMetricsOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    v.object({
      EnvironmentName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(80),
      ),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      MetricData: v.pipe(
        v.array(MetricDatumSchema),
        v.description(
          ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
