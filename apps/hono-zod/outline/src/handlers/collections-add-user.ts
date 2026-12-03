import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PermissionSchema } from '../components'

export const collectionsAddUserHandler = new Hono().post(
  '/collections.add_user',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to add to the collection' }),
      permission: PermissionSchema.exactOptional(),
      owner: z
        .boolean()
        .meta({
          description:
            'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
