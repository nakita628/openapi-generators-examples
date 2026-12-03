import { Hono } from 'hono'
import { getActionStartInstancesHandler, postActionStartInstancesHandler } from '../routes'

export const actionStartInstancesHandler = new Hono()
  .get(
    '/#Action=StartInstances',
    getActionStartInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartInstances',
    postActionStartInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
