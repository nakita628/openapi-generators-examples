import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TokenRequestSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  sValidator('json', TokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
