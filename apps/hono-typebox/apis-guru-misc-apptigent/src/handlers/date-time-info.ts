import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputDateTimeInfoSchema } from '../components'

export const dateTimeInfoHandler = new Hono().post(
  '/DateTimeInfo',
  tbValidator('json', InputDateTimeInfoSchema),
  (c) => { throw new Error('Not implemented') },
)
