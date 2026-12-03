import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OutliersRequestSchema } from '../components'

export const outlierHandler = new Hono().post(
  '/outlier',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(OutliersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
