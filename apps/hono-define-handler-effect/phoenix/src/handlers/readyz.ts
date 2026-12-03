import { Hono } from 'hono'
import { getReadyzHandler } from '../routes'

export const readyzHandler = new Hono().get(
  '/readyz',
  getReadyzHandler(async (c) => { throw new Error('Not implemented') }),
)
