import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DocGenBatchCreateRequestSchema } from '../components'

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DocGenBatchCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
