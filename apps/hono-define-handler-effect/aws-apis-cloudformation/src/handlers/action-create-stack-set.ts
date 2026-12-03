import { Hono } from 'hono'
import { getActionCreateStackSetHandler, postActionCreateStackSetHandler } from '../routes'

export const actionCreateStackSetHandler = new Hono()
  .get(
    '/#Action=CreateStackSet',
    getActionCreateStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateStackSet',
    postActionCreateStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
