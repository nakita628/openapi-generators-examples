import { Hono } from 'hono'
import { getIdHandler } from '../routes'

export const idHandler = new Hono().get(
  '/:id',
  getIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
