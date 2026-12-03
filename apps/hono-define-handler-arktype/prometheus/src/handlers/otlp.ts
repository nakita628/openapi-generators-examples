import { Hono } from 'hono'
import { postOtlpV1MetricsHandler } from '../routes'

export const otlpHandler = new Hono().post(
  '/otlp/v1/metrics',
  postOtlpV1MetricsHandler(async (c) => { throw new Error('Not implemented') }),
)
