import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsUsersHandler = new Hono().post(
  '/documents.users',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name.'),
      'userId?': type('string.uuid').describe(
        'If set, will filter the results to a specific user.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
