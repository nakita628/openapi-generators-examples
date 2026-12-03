import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DisplayRequestSchema } from '../components'

export const displayHandler = new Hono().post(
  '/display',
  sValidator('json', DisplayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
