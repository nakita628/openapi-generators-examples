import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const vversionHandler = new Hono()
  .get('/v:version/areas', sValidator('param', type({ version: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/areas/:area_Ids',
    sValidator('param', type({ area_Ids: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/daily',
    sValidator('param', type({ version: 'string' })),
    sValidator('query', type({ siteId: 'string', start_date: 'string', end_date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/overall',
    sValidator('param', type({ version: 'string' })),
    sValidator('query', type({ sites: 'string', start_date: 'string', end_date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:report_type',
    sValidator('param', type({ report_type: 'string', version: 'string' })),
    sValidator(
      'query',
      type({
        sites: 'string',
        start_date: 'string',
        end_date: 'string',
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        page_size: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reportSubTypeId?': type('string')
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
    '/v:version/reports/:start_date/to/:end_date/:report_type',
    sValidator(
      'param',
      type({ report_type: 'string', start_date: 'string', end_date: 'string', version: 'string' }),
    ),
    sValidator(
      'query',
      type({
        sites: 'string',
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        page_size: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reportSubTypeId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v:version/sites', sValidator('param', type({ version: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/sites/:site_Ids',
    sValidator('param', type({ site_Ids: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v:version/sitetypes', sValidator('param', type({ version: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/sitetypes/:siteType_Id/sites',
    sValidator(
      'param',
      type({
        siteType_Id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        version: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
