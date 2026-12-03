import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const quoteHandler = new Hono()
  .get('/quote', sValidator('query', type({ 'id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/quote',
    sValidator(
      'query',
      type({ quote: 'string', 'author?': 'string', 'tags?': 'string', 'language?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote',
    sValidator(
      'query',
      type({ quote: 'string', 'author?': 'string', 'tags?': 'string', 'language?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/quote',
    sValidator(
      'query',
      type({
        id: 'string',
        'quote?': 'string',
        'author?': 'string',
        'language?': 'string',
        'tags?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/popular',
    sValidator(
      'query',
      type({
        'language?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/search',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'language?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/popular',
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/search',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/dislike', sValidator('query', type({ quote_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/quote/dislike', sValidator('query', type({ quote_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/quote/dislike', sValidator('query', type({ quote_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image',
    sValidator(
      'query',
      type({
        id: 'string',
        'binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quote/image',
    sValidator(
      'query',
      type({
        quote_id: 'string',
        'bgimage_id?': 'string',
        'bg_color?': 'string',
        'font_id?': 'string',
        'text_color?': 'string',
        'text_size?': 'string',
        'halign?': 'string',
        'valign?': 'string',
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'branding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_transparent_layer?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quote/image/background',
    sValidator(
      'form',
      type({
        image: type('File').describe(
          'Image file to add to your collection (png/jpg/gif are supported)',
        ),
        'tags?': type('string').describe('Optional comma separated tags'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image/background', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image/background/list',
    sValidator(
      'query',
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/background/search',
    sValidator('query', type({ 'query?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/add',
    sValidator('query', type({ id: 'string', tags: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/remove',
    sValidator('query', type({ id: 'string', tags: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font',
    sValidator(
      'form',
      type({
        font: type('File').describe('Font file to add to your collection (ttf/otf are supported)'),
        'tags?': type('string').describe('Optional comma separated tags'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image/font', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image/font/list',
    sValidator(
      'query',
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quote/image/font/search', sValidator('query', type({ 'query?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quote/image/font/tags/add',
    sValidator('query', type({ id: 'string', tags: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/remove',
    sValidator('query', type({ id: 'string', tags: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/search',
    sValidator(
      'query',
      type({
        'category?': 'string',
        'author?': 'string',
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/like', sValidator('query', type({ quote_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/quote/like', sValidator('query', type({ quote_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/quote/like', sValidator('query', type({ quote_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/list',
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/random',
    sValidator(
      'query',
      type({
        'language?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/search',
    sValidator(
      'query',
      type({
        'category?': 'string',
        'author?': 'string',
        'minlength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxlength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'query?': 'string',
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/quote/tags/add', sValidator('query', type({ id: 'string', tags: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quote/tags/remove',
    sValidator('query', type({ id: 'string', tags: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
