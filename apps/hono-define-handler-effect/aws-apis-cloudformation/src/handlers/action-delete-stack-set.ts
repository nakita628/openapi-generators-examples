import { Hono } from 'hono'
import { getActionDeleteStackSetHandler, postActionDeleteStackSetHandler } from '../routes'

export const actionDeleteStackSetHandler = new Hono()
  .get(
    '/#Action=DeleteStackSet',
    getActionDeleteStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteStackSet',
    postActionDeleteStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
