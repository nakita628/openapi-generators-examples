import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TokenRequestSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  tbValidator('json', TokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
