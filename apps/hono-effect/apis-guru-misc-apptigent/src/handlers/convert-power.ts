import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertPowerSchema } from '../components'

export const convertPowerHandler = new Hono().post(
  '/ConvertPower',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertPowerSchema)),
  (c) => { throw new Error('Not implemented') },
)
