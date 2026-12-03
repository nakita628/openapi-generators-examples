import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertDurationSchema } from '../components'

export const convertDurationHandler = new Hono().post(
  '/ConvertDuration',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertDurationSchema)),
  (c) => { throw new Error('Not implemented') },
)
