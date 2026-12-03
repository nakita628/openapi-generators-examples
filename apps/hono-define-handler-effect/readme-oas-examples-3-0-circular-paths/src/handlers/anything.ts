import { Hono } from 'hono'
import { getAnythingHandler, putAnythingHandler, postAnythingHandler } from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything',
    getAnythingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything',
    putAnythingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything',
    postAnythingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
