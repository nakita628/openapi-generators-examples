import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      type({
        'Keyword?': 'string',
        'accountId?': 'string',
        'docType?': 'string',
        'fromDate?': 'string',
        'toDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/documents/:documentId', sValidator('param', type({ documentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/documents/:documentId', sValidator('param', type({ documentId: 'string' })), (c) => { throw new Error('Not implemented') })
