import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputDateTimeFormatSchema } from '../components'

export const formatDateTimeHandler = new Hono().post(
  '/FormatDateTime',
  sValidator('json', Schema.toStandardSchemaV1(InputDateTimeFormatSchema)),
  (c) => { throw new Error('Not implemented') },
)
