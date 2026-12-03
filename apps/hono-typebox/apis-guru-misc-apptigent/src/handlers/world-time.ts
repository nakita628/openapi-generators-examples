import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputDateTimeConversionSchema } from '../components'

export const worldTimeHandler = new Hono().post(
  '/WorldTime',
  tbValidator('json', InputDateTimeConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
