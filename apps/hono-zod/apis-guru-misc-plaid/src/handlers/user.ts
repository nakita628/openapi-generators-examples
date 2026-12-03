import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UserCreateRequestSchema } from '../components'

export const userHandler = new Hono().post(
  '/user/create',
  sValidator('json', UserCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
