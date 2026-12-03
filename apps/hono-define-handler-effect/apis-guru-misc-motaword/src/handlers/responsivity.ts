import { Hono } from 'hono'
import { getResponsivityHandler } from '../routes'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  getResponsivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
