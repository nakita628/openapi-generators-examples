import { Hono } from 'hono'
import {
  getCharacterHandler,
  getCharacterSearchHandler,
  postCharacterSearchHandler,
} from '../routes'

export const characterHandler = new Hono()
  .get(
    '/character',
    getCharacterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/character/search',
    getCharacterSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/character/search',
    postCharacterSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
