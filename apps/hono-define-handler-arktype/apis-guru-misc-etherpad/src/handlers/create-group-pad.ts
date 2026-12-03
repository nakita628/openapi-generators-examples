import { Hono } from 'hono'
import { getCreateGroupPadHandler, postCreateGroupPadHandler } from '../routes'

export const createGroupPadHandler = new Hono()
  .get(
    '/createGroupPad',
    getCreateGroupPadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createGroupPad',
    postCreateGroupPadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
