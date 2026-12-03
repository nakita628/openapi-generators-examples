import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LocationUpdateContentSchema } from '../components'

export const locationHandler = new Hono().post(
  '/location',
  tbValidator('json', LocationUpdateContentSchema),
  (c) => { throw new Error('Not implemented') },
)
