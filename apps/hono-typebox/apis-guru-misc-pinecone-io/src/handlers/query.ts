import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { QueryRequestSchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  tbValidator('json', QueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
