import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputDateTimeFormatSchema } from '../components'

export const formatDateTimeHandler = new Hono().post(
  '/FormatDateTime',
  tbValidator('json', InputDateTimeFormatSchema),
  (c) => { throw new Error('Not implemented') },
)
