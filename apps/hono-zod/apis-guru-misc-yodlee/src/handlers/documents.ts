import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      z.object({
        Keyword: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
        docType: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
