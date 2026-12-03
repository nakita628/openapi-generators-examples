import { Hono } from 'hono'
import { getRatingProductIdHandler } from '../routes'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  getRatingProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
