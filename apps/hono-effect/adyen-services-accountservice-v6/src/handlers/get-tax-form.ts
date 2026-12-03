import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetTaxFormRequestSchema } from '../components'

export const getTaxFormHandler = new Hono().post(
  '/getTaxForm',
  sValidator('json', Schema.toStandardSchemaV1(GetTaxFormRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
