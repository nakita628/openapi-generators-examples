import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SessionTokenCreateRequestSchema } from '../components'

export const sessionHandler = new Hono().post(
  '/session/token/create',
  sValidator('json', SessionTokenCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
