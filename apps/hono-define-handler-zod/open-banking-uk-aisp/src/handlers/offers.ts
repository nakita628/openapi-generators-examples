import { Hono } from 'hono'
import { getOffersHandler } from '../routes'

export const offersHandler = new Hono().get(
  '/offers',
  getOffersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
