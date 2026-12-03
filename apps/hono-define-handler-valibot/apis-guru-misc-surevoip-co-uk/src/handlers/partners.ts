import { Hono } from 'hono'
import { getPartnersHandler } from '../routes'

export const partnersHandler = new Hono().get(
  '/partners',
  getPartnersHandler(async (c) => { throw new Error('Not implemented') }),
)
