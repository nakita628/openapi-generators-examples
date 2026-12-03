import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema } from '../components'

export const collectionsAddUserHandler = new Hono().post(
  '/collections.add_user',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Identifier for the collection' }),
      userId: Type.String({
        format: 'uuid',
        description: 'Identifier for the user to add to the collection',
      }),
      permission: Type.Optional(PermissionSchema),
      owner: Type.Optional(
        Type.Boolean({
          description:
            'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
