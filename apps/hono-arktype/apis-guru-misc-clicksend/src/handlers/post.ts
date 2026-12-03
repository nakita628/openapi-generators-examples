import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postHandler = new Hono()
  .get('/post/direct-mail/campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/direct-mail/campaigns/price',
    sValidator(
      'json',
      type({
        'areas?': type('unknown[]').describe(
          'List of location where you want to send your campaign, and the quantity per location.',
        ),
        file_urls: type('unknown[]').describe(
          'Campaign file urls. You can submit max 2 file urls.',
        ),
        name: type('string').describe('Campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        size: type('string').describe('Campaign file size. It can be A5 or DL.'),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/direct-mail/campaigns/send',
    sValidator(
      'json',
      type({
        'areas?': type('unknown[]').describe(
          'List of location where you want to send your campaign, and the quantity per location.',
        ),
        file_urls: type('unknown[]').describe(
          'Campaign file urls. You can submit max 2 file urls.',
        ),
        name: type('string').describe('Campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        size: type('string').describe('Campaign file size. It can be A5 or DL.'),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/direct-mail/locations/search/:country/?q=:query',
    sValidator('param', type({ country: 'string', query: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/detect-address',
    sValidator(
      'json',
      type(
        type({ content: type('string').describe('Your file contents encoded in `base64`.') }),
      ).or(type({ address: type('string').describe('Your file contents encoded in `base64`.') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/letters/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/post/letters/history/export?filename=:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/price',
    sValidator(
      'json',
      type({
        'colour?': type('number').describe('Is it in colored?'),
        'duplex?': type('number').describe('Is it in duplex?'),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'priority_post?': type('number').describe(
          'Is it priority? 0 = Not Priority, 1 = Priority.',
        ),
        'recipients?': type('unknown[]').describe('Your recipients.'),
        'template_used?': type('number').describe(
          'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/send',
    sValidator(
      'json',
      type({
        'colour?': type('number').describe('Is it in colour? 0 = Black and White, 1 = Colour.'),
        'duplex?': type('number').describe('Is it in duplex? 0 = Simplex, 1 = Duplex.'),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'priority_post?': type('number').describe(
          'Is it priority? 0 = Not Priority, 1 = Priority.',
        ),
        'recipients?': type('unknown[]').describe('Your recipients.'),
        'template_used?': type('number').describe(
          'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/postcards/export?filename=:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/postcards/history', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/postcards/price',
    sValidator(
      'json',
      type({
        file_urls: type('unknown[]').describe(
          'Postcard file urls. You can submit max 2 file urls.',
        ),
        recipients: type('unknown[]').describe('Your recipients.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/postcards/send',
    sValidator(
      'json',
      type({
        file_urls: type('unknown[]').describe(
          'Postcard file urls. You can submit max 2 file urls.',
        ),
        recipients: type('unknown[]').describe('Your recipients.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/return-addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/return-addresses',
    sValidator(
      'json',
      type({
        address_city: type('string').describe('Your address city.'),
        address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
        address_line_1: type('string').describe('Your address line 1.'),
        'address_line_2?': type('string').describe('Your address line 2.'),
        address_name: type('string').describe('Your address name.'),
        address_postal_code: type('number').describe('Your address postal code.'),
        address_state: type('string').describe('Your address state.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      type({
        return_address_id: type('string').pipe((data, ctx) => {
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
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      type({
        return_address_id: type('string').pipe((data, ctx) => {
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
        address_city: type('string').describe('Your address city.'),
        address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
        address_line_1: type('string').describe('Your address line 1.'),
        'address_line_2?': type('string').describe('Your address line 2.'),
        address_name: type('string').describe('Your address name.'),
        address_postal_code: type('number').describe('Your address postal code.'),
        address_state: type('string').describe('Your address state.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      type({
        return_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
