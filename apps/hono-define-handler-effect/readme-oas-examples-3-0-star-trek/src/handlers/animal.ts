import { Hono } from 'hono'
import { getAnimalHandler, getAnimalSearchHandler, postAnimalSearchHandler } from '../routes'

export const animalHandler = new Hono()
  .get(
    '/animal',
    getAnimalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/animal/search',
    getAnimalSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/animal/search',
    postAnimalSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
