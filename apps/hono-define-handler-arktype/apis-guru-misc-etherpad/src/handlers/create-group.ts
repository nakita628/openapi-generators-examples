import { Hono } from 'hono'
import { getCreateGroupHandler, postCreateGroupHandler } from '../routes'

export const createGroupHandler = new Hono()
  .get(
    '/createGroup',
    getCreateGroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createGroup',
    postCreateGroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
