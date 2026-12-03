import { Hono } from 'hono'
import { getPetIdHandler, putPetIdHandler } from '../routes'

export const petHandler = new Hono()
  .get(
    '/pet/:id',
    getPetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/pet/:id',
    putPetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
