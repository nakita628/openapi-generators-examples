import { Hono } from 'hono'
import { getAccountIdBuildsStatusHandler } from '../routes'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  getAccountIdBuildsStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
