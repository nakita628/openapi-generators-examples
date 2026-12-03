import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertTemperatureSchema } from '../components'

export const convertTemperatureHandler = new Hono().post(
  '/ConvertTemperature',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertTemperatureSchema)),
  (c) => { throw new Error('Not implemented') },
)
