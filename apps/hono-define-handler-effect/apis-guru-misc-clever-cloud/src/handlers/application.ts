import { Hono } from 'hono'
import {
  getApplicationAppIdEnvironmentHandler,
  putApplicationAppIdEnvironmentHandler,
} from '../routes'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    getApplicationAppIdEnvironmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/application/:appId/environment',
    putApplicationAppIdEnvironmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
