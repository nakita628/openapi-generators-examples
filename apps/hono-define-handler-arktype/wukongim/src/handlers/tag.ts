import { Hono } from 'hono'
import { getTagHandler, postTagRemoveHandler } from '../routes'

export const tagHandler = new Hono()
  .get(
    '/tag',
    getTagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tag/remove',
    postTagRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
