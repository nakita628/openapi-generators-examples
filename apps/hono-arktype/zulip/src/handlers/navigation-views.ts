import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const navigationViewsHandler = new Hono()
  .get('/navigation_views', (c) => { throw new Error('Not implemented') })
  .post(
    '/navigation_views',
    sValidator(
      'form',
      type({
        fragment: type('string').describe(
          'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
        ),
        is_pinned: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
          ),
        'name?': type('string | null').describe(
          'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
        ),
        '+': 'reject',
      }).describe(
        "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/navigation_views/:fragment',
    sValidator('param', type({ fragment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/navigation_views/:fragment',
    sValidator('param', type({ fragment: 'string' })),
    sValidator('form', type('unknown | unknown')),
    (c) => { throw new Error('Not implemented') },
  )
