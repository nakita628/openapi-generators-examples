import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    sValidator('query', type({ 'uri?': 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Home', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/Ministries', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Ministries/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key/Minister',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Newsletters', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Newsletters/Images/:guid',
    sValidator('param', type({ guid: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    sValidator('param', type({ newsletterKey: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    sValidator('param', type({ newsletterKey: 'string', editionKey: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    sValidator(
      'param',
      type({ newsletterKey: 'string', editionKey: 'string', articleKey: 'string' }),
    ),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    sValidator(
      'query',
      type({
        'postKeys?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'api-version': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:indexKind/:indexKey',
    sValidator('param', type({ indexKind: 'string', indexKey: 'string' })),
    sValidator(
      'query',
      type({
        'postKind?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'api-version': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:reference',
    sValidator('param', type({ reference: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    sValidator('param', type({ indexKind: 'string', indexKey: 'string' })),
    sValidator(
      'query',
      type({
        'postKind?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'api-version': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/LatestMediaUri/:mediaType',
    sValidator('param', type({ mediaType: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ResourceLinks', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/Sectors', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Sectors/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Services', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Services/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Slides', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Slides/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Tags', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Tags/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Themes', sValidator('query', type({ 'api-version': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Themes/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
