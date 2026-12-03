import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  sValidator('json', TokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
