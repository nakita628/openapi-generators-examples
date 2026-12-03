import { Hono } from 'hono'
import {
  getOccupationHandler,
  getOccupationSearchHandler,
  postOccupationSearchHandler,
} from '../routes'

export const occupationHandler = new Hono()
  .get(
    '/occupation',
    getOccupationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/occupation/search',
    getOccupationSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/occupation/search',
    postOccupationSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
