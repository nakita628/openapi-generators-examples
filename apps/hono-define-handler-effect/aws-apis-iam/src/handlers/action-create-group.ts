import { Hono } from 'hono'
import { getActionCreateGroupHandler, postActionCreateGroupHandler } from '../routes'

export const actionCreateGroupHandler = new Hono()
  .get(
    '/#Action=CreateGroup',
    getActionCreateGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateGroup',
    postActionCreateGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
