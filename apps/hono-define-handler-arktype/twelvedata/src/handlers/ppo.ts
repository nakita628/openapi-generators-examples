import { Hono } from 'hono'
import { getPpoHandler } from '../routes'

export const ppoHandler = new Hono().get(
  '/ppo',
  getPpoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
