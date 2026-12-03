import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesRestoreHandler = new Hono().post(
  '/templates.restore',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
