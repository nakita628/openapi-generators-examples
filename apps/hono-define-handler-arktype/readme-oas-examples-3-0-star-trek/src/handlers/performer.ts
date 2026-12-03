import { Hono } from 'hono'
import {
  getPerformerHandler,
  getPerformerSearchHandler,
  postPerformerSearchHandler,
} from '../routes'

export const performerHandler = new Hono()
  .get(
    '/performer',
    getPerformerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/performer/search',
    getPerformerSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/performer/search',
    postPerformerSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
