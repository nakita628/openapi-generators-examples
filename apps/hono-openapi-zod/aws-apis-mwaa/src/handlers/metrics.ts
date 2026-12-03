import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      EnvironmentName: z
        .string()
        .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .min(1)
        .max(80),
    }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      MetricData: z
        .array(MetricDatumSchema)
        .meta({
          description:
            ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
