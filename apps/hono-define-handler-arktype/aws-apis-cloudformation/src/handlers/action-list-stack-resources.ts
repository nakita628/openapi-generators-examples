import { Hono } from 'hono'
import { getActionListStackResourcesHandler, postActionListStackResourcesHandler } from '../routes'

export const actionListStackResourcesHandler = new Hono()
  .get(
    '/#Action=ListStackResources',
    getActionListStackResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListStackResources',
    postActionListStackResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
