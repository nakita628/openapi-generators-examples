import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsRemoveGroupHandler = new Hono().post(
  '/documents.remove_group',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
