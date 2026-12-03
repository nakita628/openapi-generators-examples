import { Hono } from 'hono'
import { getActionUpdateStackSetHandler, postActionUpdateStackSetHandler } from '../routes'

export const actionUpdateStackSetHandler = new Hono()
  .get(
    '/#Action=UpdateStackSet',
    getActionUpdateStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateStackSet',
    postActionUpdateStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
