import { Hono } from 'hono'
import {
  getRiddleHandler,
  putRiddleHandler,
  postRiddleHandler,
  deleteRiddleHandler,
  getRiddleRandomHandler,
  getRiddleSearchHandler,
} from '../routes'

export const riddleHandler = new Hono()
  .get(
    '/riddle',
    getRiddleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/riddle',
    putRiddleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/riddle',
    postRiddleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/riddle',
    deleteRiddleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/riddle/random',
    getRiddleRandomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/riddle/search',
    getRiddleSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
