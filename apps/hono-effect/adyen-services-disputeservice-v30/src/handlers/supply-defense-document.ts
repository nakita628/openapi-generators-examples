import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SupplyDefenseDocumentRequestSchema } from '../components'

export const supplyDefenseDocumentHandler = new Hono().post(
  '/supplyDefenseDocument',
  sValidator('json', Schema.toStandardSchemaV1(SupplyDefenseDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
