import { Hono } from 'hono'
import { getPetsHandler, postPetsHandler, getPetsIdHandler, deletePetsIdHandler } from '../routes'

export const petsHandler = new Hono()
  .get(
    '/pets',
    getPetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pets',
    postPetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pets/:id',
    getPetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pets/:id',
    deletePetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
