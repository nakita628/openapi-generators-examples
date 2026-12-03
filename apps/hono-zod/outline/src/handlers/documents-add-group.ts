import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PermissionSchema } from '../components'

export const documentsAddGroupHandler = new Hono().post(
  '/documents.add_group',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      groupId: z.uuid(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
