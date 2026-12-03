import { Hono } from 'hono'
import {
  getAnythingStringsHandler,
  putAnythingStringsHandler,
  postAnythingStringsHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything/strings',
    getAnythingStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/strings',
    putAnythingStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/strings',
    postAnythingStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
