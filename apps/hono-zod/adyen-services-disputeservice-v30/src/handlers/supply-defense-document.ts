import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SupplyDefenseDocumentRequestSchema } from '../components'

export const supplyDefenseDocumentHandler = new Hono().post(
  '/supplyDefenseDocument',
  sValidator('json', SupplyDefenseDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
