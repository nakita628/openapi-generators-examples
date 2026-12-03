import { Hono } from 'hono'
import { postDbaasServiceMetricsServiceNameHandler } from '../routes'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  postDbaasServiceMetricsServiceNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
