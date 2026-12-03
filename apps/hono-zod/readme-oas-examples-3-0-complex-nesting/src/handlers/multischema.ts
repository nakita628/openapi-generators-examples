import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MultischemaOfEverythingSchema } from '../components'

export const multischemaHandler = new Hono().post(
  '/multischema/of-everything',
  sValidator('json', MultischemaOfEverythingSchema),
  (c) => { throw new Error('Not implemented') },
)
