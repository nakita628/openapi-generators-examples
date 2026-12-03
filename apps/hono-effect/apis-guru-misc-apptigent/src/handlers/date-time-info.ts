import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputDateTimeInfoSchema } from '../components'

export const dateTimeInfoHandler = new Hono().post(
  '/DateTimeInfo',
  sValidator('json', Schema.toStandardSchemaV1(InputDateTimeInfoSchema)),
  (c) => { throw new Error('Not implemented') },
)
