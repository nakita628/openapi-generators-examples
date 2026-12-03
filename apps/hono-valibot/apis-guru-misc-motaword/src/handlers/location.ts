import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LocationUpdateContentSchema } from '../components'

export const locationHandler = new Hono().post(
  '/location',
  sValidator('json', LocationUpdateContentSchema),
  (c) => { throw new Error('Not implemented') },
)
