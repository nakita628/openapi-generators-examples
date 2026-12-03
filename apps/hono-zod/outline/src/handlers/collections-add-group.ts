import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PermissionSchema } from '../components'

export const collectionsAddGroupHandler = new Hono().post(
  '/collections.add_group',
  sValidator(
    'json',
    z.object({ id: z.uuid(), groupId: z.uuid(), permission: PermissionSchema.exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
