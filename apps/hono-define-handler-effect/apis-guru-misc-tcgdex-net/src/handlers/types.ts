import { Hono } from 'hono'
import { getTypesHandler, getTypesTypeHandler } from '../routes'

export const typesHandler = new Hono()
  .get(
    '/types',
    getTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/types/:type',
    getTypesTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
