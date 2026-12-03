import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AdminRequestSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin',
  sValidator('json', AdminRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
