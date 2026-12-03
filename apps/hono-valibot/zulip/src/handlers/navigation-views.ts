import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const navigationViewsHandler = new Hono()
  .get('/navigation_views', (c) => { throw new Error('Not implemented') })
  .post(
    '/navigation_views',
    sValidator(
      'form',
      v.pipe(
        v.strictObject({
          fragment: v.pipe(
            v.string(),
            v.description(
              'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
            ),
            v.metadata({ examples: ['narrow/is/alerted'] }),
          ),
          is_pinned: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
              ),
              v.metadata({ examples: ['Alert Words'] }),
            ),
          ),
        }),
        v.description(
          "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/navigation_views/:fragment',
    sValidator('param', v.object({ fragment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/navigation_views/:fragment',
    sValidator('param', v.object({ fragment: v.string() })),
    sValidator('form', v.union([v.any(), v.any()])),
    (c) => { throw new Error('Not implemented') },
  )
