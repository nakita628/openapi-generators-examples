import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthGetRequestSchema } from '../components'

export const authHandler = new Hono().post(
  '/auth/get',
  tbValidator('json', AuthGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
