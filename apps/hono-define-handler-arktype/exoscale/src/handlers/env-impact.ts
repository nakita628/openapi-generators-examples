import { Hono } from 'hono'
import { getEnvImpactPeriodHandler } from '../routes'

export const envImpactHandler = new Hono().get(
  '/env-impact/:period',
  getEnvImpactPeriodHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
