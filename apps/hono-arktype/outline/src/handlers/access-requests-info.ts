import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accessRequestsInfoHandler = new Hono().post(
  '/accessRequests.info',
  sValidator(
    'json',
    type({
      'id?': type('string.uuid').describe('Unique identifier for the access request.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the document to find a pending request for the current user.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
