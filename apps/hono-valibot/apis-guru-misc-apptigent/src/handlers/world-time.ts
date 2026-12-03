import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputDateTimeConversionSchema } from '../components'

export const worldTimeHandler = new Hono().post(
  '/WorldTime',
  sValidator('json', InputDateTimeConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
