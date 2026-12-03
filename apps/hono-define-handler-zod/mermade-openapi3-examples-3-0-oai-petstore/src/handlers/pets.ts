import { Hono } from 'hono'
import { getPetsHandler, postPetsHandler, getPetsPetIdHandler } from '../routes'

export const petsHandler = new Hono()
  .get(
    '/pets',
    getPetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pets',
    postPetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pets/:petId',
    getPetsPetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
