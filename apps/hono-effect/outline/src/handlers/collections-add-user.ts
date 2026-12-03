import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PermissionSchema } from '../components'

export const collectionsAddUserHandler = new Hono().post(
  '/collections.add_user',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection',
        }),
        userId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the user to add to the collection',
        }),
        permission: Schema.optionalKey(PermissionSchema),
        owner: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
