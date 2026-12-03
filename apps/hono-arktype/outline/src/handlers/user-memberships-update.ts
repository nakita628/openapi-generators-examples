import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userMembershipsUpdateHandler = new Hono().post(
  '/userMemberships.update',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the membership.'),
      index: type('string').describe(
        'The fractional index to move the document to in the sidebar.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
