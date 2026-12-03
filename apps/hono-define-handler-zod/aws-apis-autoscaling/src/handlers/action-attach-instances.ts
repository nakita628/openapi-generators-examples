import { Hono } from 'hono'
import { getActionAttachInstancesHandler, postActionAttachInstancesHandler } from '../routes'

export const actionAttachInstancesHandler = new Hono()
  .get(
    '/#Action=AttachInstances',
    getActionAttachInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachInstances',
    postActionAttachInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
