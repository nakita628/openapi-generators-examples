import { Hono } from 'hono'
import {
  getUsageAttributionTypesHandler,
  postUsageAttributionTypesHandler,
  getUsageAttributionTypesCodeHandler,
  putUsageAttributionTypesCodeHandler,
  deleteUsageAttributionTypesCodeHandler,
} from '../routes'

export const usageAttributionTypesHandler = new Hono()
  .get(
    '/usage_attribution_types',
    getUsageAttributionTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/usage_attribution_types',
    postUsageAttributionTypesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usage_attribution_types/:code',
    getUsageAttributionTypesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/usage_attribution_types/:code',
    putUsageAttributionTypesCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/usage_attribution_types/:code',
    deleteUsageAttributionTypesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
