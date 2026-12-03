import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DocumentUploadStatusGuidListSchema } from '../components'

export const uploadsHandler = new Hono()
  .post('/uploads', (c) => { throw new Error('Not implemented') })
  .post('/uploads/report', tbValidator('json', DocumentUploadStatusGuidListSchema), (c) => { throw new Error('Not implemented') })
  .post('/uploads/validate_document', (c) => { throw new Error('Not implemented') })
  .get(
    '/uploads/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:id/download',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
