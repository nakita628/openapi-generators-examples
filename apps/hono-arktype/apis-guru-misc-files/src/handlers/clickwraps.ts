import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const clickwrapsHandler = new Hono()
  .get(
    '/clickwraps',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clickwraps',
    sValidator(
      'form',
      type({
        'body?': type('string').describe('Body text of Clickwrap (supports Markdown formatting).'),
        'name?': type('string').describe(
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        ),
        'use_with_bundles?': type("'none' | 'available' | 'require'").describe(
          'Use this Clickwrap for Bundles?',
        ),
        'use_with_inboxes?': type("'none' | 'available' | 'require'").describe(
          'Use this Clickwrap for Inboxes?',
        ),
        'use_with_users?': type("'none' | 'require'").describe(
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clickwraps/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clickwraps/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clickwraps/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'form',
      type({
        'body?': type('string').describe('Body text of Clickwrap (supports Markdown formatting).'),
        'name?': type('string').describe(
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        ),
        'use_with_bundles?': type("'none' | 'available' | 'require'").describe(
          'Use this Clickwrap for Bundles?',
        ),
        'use_with_inboxes?': type("'none' | 'available' | 'require'").describe(
          'Use this Clickwrap for Inboxes?',
        ),
        'use_with_users?': type("'none' | 'require'").describe(
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
