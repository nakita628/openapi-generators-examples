import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const exportHandler = new Hono()
  .get(
    '/export/org/assets.cisco.csv',
    sValidator('query', type({ 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/assets.csv', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/assets.json',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.jsonl',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/assets.nmap.xml', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/export/org/assets.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/assets.servicenow.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/assets/sync/created/assets.json',
    sValidator(
      'query',
      type({
        'search?': 'string',
        'fields?': 'string',
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets/sync/updated/assets.json',
    sValidator(
      'query',
      type({
        'search?': 'string',
        'fields?': 'string',
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/services.csv', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/services.json',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.jsonl',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/services.servicenow.csv', (c) => { throw new Error('Not implemented') })
  .get('/export/org/sites.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/sites.json',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.jsonl',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/org/wireless.csv', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/export/org/wireless.json',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.jsonl',
    sValidator('query', type({ 'search?': 'string', 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
