import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsRemoveUserHandler = new Hono().post(
  '/collections.remove_user',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the collection'),
      userId: type('string.uuid').describe('Identifier for the user to remove from the collection'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
