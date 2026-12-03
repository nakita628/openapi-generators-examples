import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MultischemaOfEverythingSchema } from '../components'

export const multischemaHandler = new Hono().post(
  '/multischema/of-everything',
  tbValidator('json', MultischemaOfEverythingSchema),
  (c) => { throw new Error('Not implemented') },
)
