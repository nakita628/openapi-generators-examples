import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputNumberRangeSchema } from '../components'

export const randomNumberHandler = new Hono().post(
  '/RandomNumber',
  sValidator('json', Schema.toStandardSchemaV1(InputNumberRangeSchema)),
  (c) => { throw new Error('Not implemented') },
)
