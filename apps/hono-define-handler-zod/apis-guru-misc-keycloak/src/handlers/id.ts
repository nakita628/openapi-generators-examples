import { Hono } from 'hono'
import { getIdNameHandler } from '../routes'

export const idHandler = new Hono().get(
  '/:id/name',
  getIdNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
