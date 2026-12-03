import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  sValidator(
    'json',
    z.object({
      name: z.string().max(255).exactOptional(),
      language: z.string().exactOptional(),
      avatarUrl: z.url().exactOptional(),
      preferences: z
        .object({
          sidebarSectionOrder: z
            .array(z.enum(['starred', 'shared', 'collections']))
            .meta({
              description:
                'The order in which the top-level sections appear in the sidebar of the app UI.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
