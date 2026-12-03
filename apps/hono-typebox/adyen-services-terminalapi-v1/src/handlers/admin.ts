import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AdminRequestSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin',
  tbValidator('json', AdminRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
