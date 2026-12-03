import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  tbValidator('json', TokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
