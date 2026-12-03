import { Hono } from 'hono'
import {
  getVideoGameHandler,
  getVideoGameSearchHandler,
  postVideoGameSearchHandler,
} from '../routes'

export const videoGameHandler = new Hono()
  .get(
    '/videoGame',
    getVideoGameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videoGame/search',
    getVideoGameSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videoGame/search',
    postVideoGameSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
