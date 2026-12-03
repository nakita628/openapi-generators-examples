import { Hono } from 'hono'
import { getPersonasHandler, getPersonasIdHandler } from '../routes'

export const personasHandler = new Hono()
  .get(
    '/personas',
    getPersonasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/personas/:id',
    getPersonasIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
