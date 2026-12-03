import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SessionTokenCreateRequestSchema } from '../components'

export const sessionHandler = new Hono().post(
  '/session/token/create',
  tbValidator('json', SessionTokenCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
