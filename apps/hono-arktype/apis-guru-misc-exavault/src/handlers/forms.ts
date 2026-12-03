import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formsHandler = new Hono()
  .get(
    '/forms',
    sValidator('query', type({ shareHash: 'string', 'include?': "'share'" })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/entries/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/forms/entries/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:id',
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
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/forms/:id',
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
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        'cssStyles?': 'string',
        'elements?': type(
          type({
            'id?': type('number.integer').describe(
              "ID of the form element. If you're adding a new element to the form, do not include this field.",
            ),
            'name?': type('string').describe('Name of the form element.'),
            'order?': type('number.integer').describe(
              'The order the fields will be displayed to the recipient. Starts at 0. ',
            ),
            'settings?': type({
              'isRequired?': type('boolean').describe(
                'True is the form element is required for submission. ',
              ),
              'senderEmail?': 'boolean',
              'useAsFolderName?': type('boolean').describe(
                'True if the submitted response should be used as the name for the new folder. ',
              ),
            }),
            'type?': type("'name' | 'email' | 'text' | 'textarea' | 'upload_area'").describe(
              'Type of form field to use.',
            ),
          }),
        ).array(),
        'formDescription?': type('string').describe(
          'Set a description for the form that will be visible to recipients. ',
        ),
        'submitButtonText?': type('string').describe(
          'Text to be displayed on the submission button.',
        ),
        'successMessage?': type('string').describe(
          'Text to be displayed when a recipient has submitted the form. ',
        ),
      }).describe('CSS Styles of the form.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
