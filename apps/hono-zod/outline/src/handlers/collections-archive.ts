import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsArchiveHandler = new Hono().post(
  '/collections.archive',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
