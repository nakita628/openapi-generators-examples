import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchDocumentIdSchema, PostDocumentsSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      v.partial(
        v.object({
          datasetId: v.string(),
          nextToken: v.string(),
          order: v.string(),
          documentId: v.string(),
          consentId: v.string(),
          maxResults: v.string(),
          sortBy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostDocumentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents',
    sValidator(
      'query',
      v.partial(
        v.object({
          consentId: v.string(),
          datasetId: v.string(),
          nextToken: v.string(),
          maxResults: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/documents', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/documents/:documentId',
    sValidator('param', v.object({ documentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:documentId',
    sValidator('param', v.object({ documentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/documents/:documentId',
    sValidator('param', v.object({ documentId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:documentId',
    sValidator('param', v.object({ documentId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchDocumentIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
