import { Hono } from 'hono'
import { getMagazineHandler, getMagazineSearchHandler, postMagazineSearchHandler } from '../routes'

export const magazineHandler = new Hono()
  .get(
    '/magazine',
    getMagazineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/magazine/search',
    getMagazineSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/magazine/search',
    postMagazineSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
