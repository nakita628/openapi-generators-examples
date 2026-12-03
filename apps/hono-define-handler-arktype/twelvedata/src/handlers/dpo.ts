import { Hono } from 'hono'
import { getDpoHandler } from '../routes'

export const dpoHandler = new Hono().get(
  '/dpo',
  getDpoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
