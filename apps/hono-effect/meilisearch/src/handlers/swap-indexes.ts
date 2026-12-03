import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SwapIndexesPayloadSchema } from '../components'

export const swapIndexesHandler = new Hono().post(
  '/swap-indexes',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Array(SwapIndexesPayloadSchema))),
  (c) => { throw new Error('Not implemented') },
)
