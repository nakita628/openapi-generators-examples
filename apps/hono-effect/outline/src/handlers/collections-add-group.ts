import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PermissionSchema } from '../components'

export const collectionsAddGroupHandler = new Hono().post(
  '/collections.add_group',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        groupId: Schema.String.check(Schema.isUUID()),
        permission: Schema.optionalKey(PermissionSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
