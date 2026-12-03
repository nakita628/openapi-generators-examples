import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsRemoveUserHandler = new Hono().post(
  '/documents.remove_user',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      userId: 'string.uuid',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
