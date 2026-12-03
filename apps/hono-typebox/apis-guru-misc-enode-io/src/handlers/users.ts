import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono()
  .delete(
    '/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/authorization',
    tbValidator('param', Type.Object({ userId: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/link',
    tbValidator('param', Type.Object({ userId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'json',
      Type.Object({
        forceLanguage: Type.Optional(
          Type.String({
            description:
              "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
            examples: ['nb-NO'],
          }),
        ),
        linkMultiple: Type.Optional(
          Type.Boolean({
            description:
              'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
            default: false,
          }),
        ),
        userImage: Type.Optional(
          Type.String({
            description:
              'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
            examples: ['https://cdn.website.example/user/x/profile.jpg'],
          }),
        ),
        userName: Type.Optional(
          Type.String({
            description:
              "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
            examples: ['Ola'],
          }),
        ),
        vendor: Type.Optional(
          Type.Union(
            [
              Type.Literal('TESLA'),
              Type.Literal('BMW'),
              Type.Literal('AUDI'),
              Type.Literal('VOLKSWAGEN'),
              Type.Literal('HYUNDAI'),
              Type.Literal('PEUGEOT'),
              Type.Literal('NISSAN'),
            ],
            {
              description:
                'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
              examples: ['TESLA'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
