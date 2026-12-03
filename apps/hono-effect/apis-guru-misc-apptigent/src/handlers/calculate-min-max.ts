import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCalculateMinMaxSchema } from '../components'

export const calculateMinMaxHandler = new Hono().post(
  '/CalculateMinMax',
  sValidator('json', Schema.toStandardSchemaV1(InputCalculateMinMaxSchema)),
  (c) => { throw new Error('Not implemented') },
)
