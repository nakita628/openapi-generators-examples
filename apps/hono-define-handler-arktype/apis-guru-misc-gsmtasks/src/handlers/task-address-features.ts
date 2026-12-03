import { Hono } from 'hono'
import { getTaskAddressFeaturesIndexHandler, getTaskAddressFeaturesIdIndexHandler } from '../routes'

export const taskAddressFeaturesHandler = new Hono()
  .get(
    '/task_address_features/',
    getTaskAddressFeaturesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_address_features/:id/',
    getTaskAddressFeaturesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
