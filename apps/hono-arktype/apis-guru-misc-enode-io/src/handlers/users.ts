import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .delete(
    '/users/:userId',
    sValidator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/authorization',
    sValidator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/link',
    sValidator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'forceLanguage?': type('string').describe(
          "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
        ),
        'linkMultiple?': type('boolean').describe(
          'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
        ),
        'userImage?': type('string').describe(
          'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
        ),
        'userName?': type('string').describe(
          "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
        ),
        'vendor?': type(
          "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
        ).describe(
          'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
