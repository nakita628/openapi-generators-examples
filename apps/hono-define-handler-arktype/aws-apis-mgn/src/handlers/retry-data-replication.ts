import { Hono } from 'hono'
import { postRetryDataReplicationHandler } from '../routes'

export const retryDataReplicationHandler = new Hono().post(
  '/RetryDataReplication',
  postRetryDataReplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
