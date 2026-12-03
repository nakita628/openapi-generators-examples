import { Hono } from 'hono'
import { getWorkerFeaturesIndexHandler, getWorkerFeaturesUserIdIndexHandler } from '../routes'

export const workerFeaturesHandler = new Hono()
  .get(
    '/worker_features/',
    getWorkerFeaturesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/worker_features/:user_id/',
    getWorkerFeaturesUserIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
