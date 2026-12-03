import { Hono } from 'hono'
import { postFileHandler, postFileJsonHandler } from '../routes'

export const fileHandler = new Hono()
  .post(
    '/file',
    postFileHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file/json',
    postFileJsonHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
