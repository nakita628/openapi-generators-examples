import { Hono } from 'hono'
import { postSyncDeploymentJobHandler } from '../routes'

export const syncDeploymentJobHandler = new Hono().post(
  '/syncDeploymentJob',
  postSyncDeploymentJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
