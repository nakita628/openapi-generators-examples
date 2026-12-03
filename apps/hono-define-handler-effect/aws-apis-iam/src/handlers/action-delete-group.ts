import { Hono } from 'hono'
import { getActionDeleteGroupHandler, postActionDeleteGroupHandler } from '../routes'

export const actionDeleteGroupHandler = new Hono()
  .get(
    '/#Action=DeleteGroup',
    getActionDeleteGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteGroup',
    postActionDeleteGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
