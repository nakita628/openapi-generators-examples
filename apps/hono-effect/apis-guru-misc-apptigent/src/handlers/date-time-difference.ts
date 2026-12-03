import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputDateTimeDifferenceSchema } from '../components'

export const dateTimeDifferenceHandler = new Hono().post(
  '/DateTimeDifference',
  sValidator('json', Schema.toStandardSchemaV1(InputDateTimeDifferenceSchema)),
  (c) => { throw new Error('Not implemented') },
)
