import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DisplayRequestSchema } from '../components'

export const displayHandler = new Hono().post(
  '/display',
  tbValidator('json', DisplayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
