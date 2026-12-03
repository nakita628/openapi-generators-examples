import { Hono } from 'hono'
import { getActionReleaseHostsHandler, postActionReleaseHostsHandler } from '../routes'

export const actionReleaseHostsHandler = new Hono()
  .get(
    '/#Action=ReleaseHosts',
    getActionReleaseHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReleaseHosts',
    postActionReleaseHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
