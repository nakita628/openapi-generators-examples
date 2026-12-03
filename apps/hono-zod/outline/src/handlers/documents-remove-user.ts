import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsRemoveUserHandler = new Hono().post(
  '/documents.remove_user',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      userId: z.uuid(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
