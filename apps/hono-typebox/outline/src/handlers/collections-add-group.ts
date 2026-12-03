import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema } from '../components'

export const collectionsAddGroupHandler = new Hono().post(
  '/collections.add_group',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      groupId: Type.String({ format: 'uuid' }),
      permission: Type.Optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
