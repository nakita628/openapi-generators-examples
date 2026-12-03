import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sharesInfoHandler = new Hono().post(
  '/shares.info',
  sValidator(
    'json',
    type({
      'id?': type('string').describe(
        'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
      ),
      'documentId?': type('string.uuid').describe(
        'Unique identifier for a document. One of id or documentId must be provided.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
