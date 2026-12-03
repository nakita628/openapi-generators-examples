import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SupplyDefenseDocumentRequestSchema } from '../components'

export const supplyDefenseDocumentHandler = new Hono().post(
  '/supplyDefenseDocument',
  tbValidator('json', SupplyDefenseDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
