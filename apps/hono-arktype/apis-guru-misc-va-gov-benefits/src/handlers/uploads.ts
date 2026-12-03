import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DocumentUploadStatusGuidListSchema } from '../components'

export const uploadsHandler = new Hono()
  .post('/uploads', (c) => { throw new Error('Not implemented') })
  .post('/uploads/report', sValidator('json', DocumentUploadStatusGuidListSchema), (c) => { throw new Error('Not implemented') })
  .post('/uploads/validate_document', (c) => { throw new Error('Not implemented') })
  .get('/uploads/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/uploads/:id/download', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
