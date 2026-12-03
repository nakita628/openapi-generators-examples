import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    tbValidator(
      'query',
      Type.Object({
        Keyword: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
        docType: Type.Optional(Type.String()),
        fromDate: Type.Optional(Type.String()),
        toDate: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
