import { Hono } from 'hono'
import { getActionListStacksHandler, postActionListStacksHandler } from '../routes'

export const actionListStacksHandler = new Hono()
  .get(
    '/#Action=ListStacks',
    getActionListStacksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListStacks',
    postActionListStacksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
