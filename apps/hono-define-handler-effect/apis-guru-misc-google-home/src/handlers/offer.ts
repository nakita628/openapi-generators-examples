import { Hono } from 'hono'
import { getOfferHandler } from '../routes'

export const offerHandler = new Hono().get(
  '/offer',
  getOfferHandler(async (c) => { throw new Error('Not implemented') }),
)
