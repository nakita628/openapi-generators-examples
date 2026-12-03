import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const navigationViewsHandler = new Hono()
  .get('/navigation_views', (c) => { throw new Error('Not implemented') })
  .post(
    '/navigation_views',
    sValidator(
      'form',
      z
        .strictObject({
          fragment: z
            .string()
            .meta({
              description:
                'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
              examples: ['narrow/is/alerted'],
            }),
          is_pinned: z
            .stringbool()
            .meta({
              description:
                'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
              examples: [true],
            }),
          name: z
            .string()
            .nullable()
            .meta({
              description:
                'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
              examples: ['Alert Words'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/navigation_views/:fragment',
    sValidator('param', z.object({ fragment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/navigation_views/:fragment',
    sValidator('param', z.object({ fragment: z.string() })),
    sValidator('form', z.union([z.any(), z.any()])),
    (c) => { throw new Error('Not implemented') },
  )
