import { Hono } from 'hono'
import { getActionExecutePolicyHandler, postActionExecutePolicyHandler } from '../routes'

export const actionExecutePolicyHandler = new Hono()
  .get(
    '/#Action=ExecutePolicy',
    getActionExecutePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ExecutePolicy',
    postActionExecutePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
