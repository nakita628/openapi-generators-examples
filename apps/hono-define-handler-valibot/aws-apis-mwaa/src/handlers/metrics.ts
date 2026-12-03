import { Hono } from 'hono'
import { postMetricsEnvironmentsEnvironmentNameHandler } from '../routes'

export const metricsHandler = new Hono().post(
  '/metrics/environments/:EnvironmentName',
  postMetricsEnvironmentsEnvironmentNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
