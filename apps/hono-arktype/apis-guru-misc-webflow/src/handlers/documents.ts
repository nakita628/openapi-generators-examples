import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchDocumentIdSchema, PostDocumentsSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      type({
        'datasetId?': 'string',
        'nextToken?': 'string',
        'order?': 'string',
        'documentId?': 'string',
        'consentId?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostDocumentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents',
    sValidator(
      'query',
      type({
        'consentId?': 'string',
        'datasetId?': 'string',
        'nextToken?': 'string',
        'maxResults?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/documents', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/documents/:documentId', sValidator('param', type({ documentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/documents/:documentId', sValidator('param', type({ documentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/documents/:documentId',
    sValidator('param', type({ documentId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:documentId',
    sValidator('param', type({ documentId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchDocumentIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
