import { Hono } from 'hono'
import {
  getTechnologyHandler,
  getTechnologySearchHandler,
  postTechnologySearchHandler,
} from '../routes'

export const technologyHandler = new Hono()
  .get(
    '/technology',
    getTechnologyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/technology/search',
    getTechnologySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/technology/search',
    postTechnologySearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
