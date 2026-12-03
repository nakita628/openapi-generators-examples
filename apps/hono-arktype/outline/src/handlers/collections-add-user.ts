import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema } from '../components'

export const collectionsAddUserHandler = new Hono().post(
  '/collections.add_user',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the collection'),
      userId: type('string.uuid').describe('Identifier for the user to add to the collection'),
      'permission?': PermissionSchema,
      'owner?': type('boolean').describe(
        'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
