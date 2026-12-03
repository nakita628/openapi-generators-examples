import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertDistanceSchema } from '../components'

export const convertDistanceHandler = new Hono().post(
  '/ConvertDistance',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertDistanceSchema)),
  (c) => { throw new Error('Not implemented') },
)
