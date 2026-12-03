import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emailHandler = new Hono()
  .put(
    '/email/address-verify/:email_address_id/send',
    sValidator(
      'param',
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/address-verify/:email_address_id/verify/:activation_token',
    sValidator(
      'param',
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        activation_token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/addresses',
    sValidator(
      'json',
      type({
        'Body?': type('string').describe('{\n    "email_address" : "test222@user.com"\n}'),
        email_address: type('string').describe('Your email.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/history/export?filename=:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/master-templates', (c) => { throw new Error('Not implemented') })
  .get('/email/master-templates-categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/master-templates-categories/:category_id',
    sValidator('param', type({ category_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories/:category_id/master-templates',
    sValidator('param', type({ category_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/price',
    sValidator(
      'json',
      type({
        attachments: type('unknown[]').describe(
          'The attachments of the email. See sample request for more details.',
        ),
        'bcc?': type('unknown[]').describe(
          'The bcc of the email. See sample request for more details.',
        ),
        body: type('string').describe('The content of the email.'),
        'cc?': type('unknown[]').describe(
          'The cc of the email. See sample request for more details.',
        ),
        'from.email_address_id': type('number').describe("The sender's email address id."),
        'from.name?': type('string').describe("The sender's name."),
        subject: type('string').describe('The subject of the email.'),
        to: type('unknown[]').describe(
          'The recipients of the email. See sample request for more details.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/receipts',
    sValidator(
      'json',
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/send',
    sValidator(
      'json',
      type({
        'attachments?': type('unknown[]').describe('The attachments of the email.'),
        'bcc?': type('unknown[]').describe(
          'The bcc of the email. Follows the same structure as `to`.',
        ),
        body: type('string').describe('The content of the email.'),
        'cc?': type('unknown[]').describe(
          'The cc of the email. Follows the same structure as `to`.',
        ),
        'from.email_address_id': type('number').describe("The sender's email address ID."),
        'from.name?': type('string').describe("The sender's name."),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        to: type('unknown[]').describe('The recipients of the email.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/templates',
    sValidator(
      'json',
      type({
        template_id_master: type('number').describe(
          'The ID of the master template you want to base on.',
        ),
        template_name: type('string').describe('The intended name for the new template.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/templates-images/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
      'json',
      type({
        'image?': type('string').describe('Uploads your selected image file.'),
        'url?': type('string').describe('Uploads the image from the supplied URL.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/templates/:template_id',
    sValidator(
      'param',
      type({
        template_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/templates/:template_id',
    sValidator(
      'param',
      type({
        template_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        body: type('string').describe('Your template body.'),
        template_name: type('string').describe('The intended name for the new template.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/templates/:template_id',
    sValidator(
      'param',
      type({
        template_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
