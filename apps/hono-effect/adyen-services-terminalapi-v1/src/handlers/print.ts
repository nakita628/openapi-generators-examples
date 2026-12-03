import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PrintRequestSchema } from '../components'

export const printHandler = new Hono().post(
  '/print',
  sValidator('json', Schema.toStandardSchemaV1(PrintRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
