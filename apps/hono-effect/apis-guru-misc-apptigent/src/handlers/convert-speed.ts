import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertSpeedSchema } from '../components'

export const convertSpeedHandler = new Hono().post(
  '/ConvertSpeed',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertSpeedSchema)),
  (c) => { throw new Error('Not implemented') },
)
