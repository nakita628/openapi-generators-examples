import { Hono } from 'hono'
import { getListSessionsOfGroupHandler, postListSessionsOfGroupHandler } from '../routes'

export const listSessionsOfGroupHandler = new Hono()
  .get(
    '/listSessionsOfGroup',
    getListSessionsOfGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listSessionsOfGroup',
    postListSessionsOfGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
