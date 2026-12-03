import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertAreaSchema } from '../components'

export const convertAreaHandler = new Hono().post(
  '/ConvertArea',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertAreaSchema)),
  (c) => { throw new Error('Not implemented') },
)
