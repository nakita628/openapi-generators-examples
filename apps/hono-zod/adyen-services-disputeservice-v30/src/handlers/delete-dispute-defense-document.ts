import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeleteDefenseDocumentRequestSchema } from '../components'

export const deleteDisputeDefenseDocumentHandler = new Hono().post(
  '/deleteDisputeDefenseDocument',
  sValidator('json', DeleteDefenseDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
