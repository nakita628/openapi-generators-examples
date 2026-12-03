import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const navigationViewsHandler = new Hono()
  .get('/navigation_views', (c) => { throw new Error('Not implemented') })
  .post(
    '/navigation_views',
    tbValidator(
      'form',
      Type.Object(
        {
          fragment: Type.String({
            description:
              'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
            examples: ['narrow/is/alerted'],
          }),
          is_pinned: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
                examples: ['Alert Words'],
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/navigation_views/:fragment',
    tbValidator('param', Type.Object({ fragment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/navigation_views/:fragment',
    tbValidator('param', Type.Object({ fragment: Type.String() })),
    tbValidator('form', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
