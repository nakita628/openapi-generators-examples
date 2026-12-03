import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TokenRequestSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/api/v1/token',
  tbValidator('form', TokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
