import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsDeleteHandler = new Hono().post(
  '/collections.delete',
  sValidator(
    'json',
    z.object({
      id: z.uuid(),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
