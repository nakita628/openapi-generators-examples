import { Hono } from 'hono'
import {
  getKeyHandler,
  postKeyHandler,
  optionsKeyHandler,
  deleteKeyKeyHandler,
  optionsKeyKeyHandler,
} from '../routes'

export const keyHandler = new Hono()
  .get(
    '/key',
    getKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/key',
    postKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/key',
    optionsKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/key/:key',
    deleteKeyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/key/:key',
    optionsKeyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
