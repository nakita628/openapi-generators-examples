import { Hono } from 'hono'
import { getAbilitiesHandler, getAbilitiesIdHandler } from '../routes'

export const abilitiesHandler = new Hono()
  .get(
    '/abilities',
    getAbilitiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/abilities/:id',
    getAbilitiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
