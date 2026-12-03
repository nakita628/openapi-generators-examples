import { Hono } from 'hono'
import { getActionPauseClusterHandler, postActionPauseClusterHandler } from '../routes'

export const actionPauseClusterHandler = new Hono()
  .get(
    '/#Action=PauseCluster',
    getActionPauseClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PauseCluster',
    postActionPauseClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
