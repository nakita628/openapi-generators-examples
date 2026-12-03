import { Hono } from 'hono'
import {
  getSsoStrategiesHandler,
  getSsoStrategiesIdHandler,
  postSsoStrategiesIdSyncHandler,
} from '../routes'

export const ssoStrategiesHandler = new Hono()
  .get(
    '/sso_strategies',
    getSsoStrategiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sso_strategies/:id',
    getSsoStrategiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sso_strategies/:id/sync',
    postSsoStrategiesIdSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
