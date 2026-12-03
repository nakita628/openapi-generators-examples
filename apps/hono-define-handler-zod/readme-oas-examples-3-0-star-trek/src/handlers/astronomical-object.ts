import { Hono } from 'hono'
import {
  getAstronomicalObjectHandler,
  getAstronomicalObjectSearchHandler,
  postAstronomicalObjectSearchHandler,
} from '../routes'

export const astronomicalObjectHandler = new Hono()
  .get(
    '/astronomicalObject',
    getAstronomicalObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/astronomicalObject/search',
    getAstronomicalObjectSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/astronomicalObject/search',
    postAstronomicalObjectSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
