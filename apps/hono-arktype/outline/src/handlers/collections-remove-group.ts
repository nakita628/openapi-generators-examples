import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsRemoveGroupHandler = new Hono().post(
  '/collections.remove_group',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the collection'),
      groupId: 'string.uuid',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
