import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputDateTimeInfoSchema } from '../components'

export const dateTimeInfoHandler = new Hono().post(
  '/DateTimeInfo',
  sValidator('json', InputDateTimeInfoSchema),
  (c) => { throw new Error('Not implemented') },
)
