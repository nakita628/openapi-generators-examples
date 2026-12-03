import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema } from '../components'

export const collectionsAddGroupHandler = new Hono().post(
  '/collections.add_group',
  sValidator(
    'json',
    type({ id: 'string.uuid', groupId: 'string.uuid', 'permission?': PermissionSchema }),
  ),
  (c) => { throw new Error('Not implemented') },
)
