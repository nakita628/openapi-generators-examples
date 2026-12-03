import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserCreateRequestSchema } from '../components'

export const userHandler = new Hono().post(
  '/user/create',
  tbValidator('json', UserCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
