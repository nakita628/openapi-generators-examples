import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accessRequestsCreateHandler = new Hono().post(
  '/accessRequests.create',
  sValidator(
    'json',
    type({
      documentId: type('string.uuid').describe('Identifier for the document to request access to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
