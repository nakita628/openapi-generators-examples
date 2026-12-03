import { Hono } from 'hono'
import { getCampagneHandler } from '../routes'

export const campagneHandler = new Hono().get(
  '/campagne',
  getCampagneHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
