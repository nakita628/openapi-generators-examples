import { Hono } from 'hono'
import { getDeleteGroupHandler, postDeleteGroupHandler } from '../routes'

export const deleteGroupHandler = new Hono()
  .get(
    '/deleteGroup',
    getDeleteGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deleteGroup',
    postDeleteGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
