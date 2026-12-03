import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputDateTimeFormatSchema } from '../components'

export const formatDateTimeHandler = new Hono().post(
  '/FormatDateTime',
  sValidator('json', InputDateTimeFormatSchema),
  (c) => { throw new Error('Not implemented') },
)
