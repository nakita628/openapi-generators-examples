import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchDocumentIdSchema, PostDocumentsSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      z.object({
        datasetId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        documentId: z.string().exactOptional(),
        consentId: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostDocumentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents',
    sValidator(
      'query',
      z.object({
        consentId: z.string().exactOptional(),
        datasetId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/documents', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/documents/:documentId',
    sValidator('param', z.object({ documentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:documentId',
    sValidator('param', z.object({ documentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/documents/:documentId',
    sValidator('param', z.object({ documentId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:documentId',
    sValidator('param', z.object({ documentId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchDocumentIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
