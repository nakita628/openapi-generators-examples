import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputTrimStringSchema } from '../components'

export const trimStringHandler = new Hono().post(
  '/TrimString',
  sValidator('json', InputTrimStringSchema),
  (c) => { throw new Error('Not implemented') },
)
