import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the revision.' }),
      name: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'The name of the revision, or `null` to remove an existing name.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
