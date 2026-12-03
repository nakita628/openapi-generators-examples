import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      v.partial(
        v.object({
          Keyword: v.string(),
          accountId: v.string(),
          docType: v.string(),
          fromDate: v.string(),
          toDate: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
