import { Hono } from 'hono'
import { postTerminateTargetInstancesHandler } from '../routes'

export const terminateTargetInstancesHandler = new Hono().post(
  '/TerminateTargetInstances',
  postTerminateTargetInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
