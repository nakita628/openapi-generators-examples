import { Hono } from 'hono'
import { getTypesIdHandler } from '../routes'

export const typesHandler = new Hono().get(
  '/types/:id',
  getTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
