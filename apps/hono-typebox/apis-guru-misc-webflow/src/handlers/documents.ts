import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchDocumentIdSchema, PostDocumentsSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    tbValidator(
      'query',
      Type.Object({
        datasetId: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        documentId: Type.Optional(Type.String()),
        consentId: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostDocumentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents',
    tbValidator(
      'query',
      Type.Object({
        consentId: Type.Optional(Type.String()),
        datasetId: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/documents', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/documents/:documentId',
    tbValidator('param', Type.Object({ documentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:documentId',
    tbValidator('param', Type.Object({ documentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/documents/:documentId',
    tbValidator('param', Type.Object({ documentId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:documentId',
    tbValidator('param', Type.Object({ documentId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchDocumentIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
