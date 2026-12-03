import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertAngleSchema } from '../components'

export const convertAngleHandler = new Hono().post(
  '/ConvertAngle',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertAngleSchema)),
  (c) => { throw new Error('Not implemented') },
)
