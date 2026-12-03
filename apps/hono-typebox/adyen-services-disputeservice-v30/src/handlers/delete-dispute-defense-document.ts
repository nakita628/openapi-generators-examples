import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeleteDefenseDocumentRequestSchema } from '../components'

export const deleteDisputeDefenseDocumentHandler = new Hono().post(
  '/deleteDisputeDefenseDocument',
  tbValidator('json', DeleteDefenseDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
