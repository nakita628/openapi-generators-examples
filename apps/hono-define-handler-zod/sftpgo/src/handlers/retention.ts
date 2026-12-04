import { Hono } from 'hono'
import { getRetentionUsersChecksHandler } from '../routes'

export const retentionHandler = new Hono().get(
  '/retention/users/checks',
  getRetentionUsersChecksHandler(async (c) => { throw new Error('Not implemented') }),
)
