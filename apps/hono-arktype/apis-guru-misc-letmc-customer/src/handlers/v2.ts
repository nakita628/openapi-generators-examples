import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v2Handler = new Hono()
  .get(
    '/v2/customer/:shortName/branch/branches',
    sValidator('param', type({ shortName: 'string' })),
    sValidator(
      'query',
      type({
        offset: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        count: type('string')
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
    '/v2/customer/:shortName/branch/branches/:branchID',
    sValidator('param', type({ shortName: 'string', branchID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/accounting',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/document',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string', ID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/inventory',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string', tenancyID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/invoice',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string', invoiceID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/landlordcrmentries',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/maintenance',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/profitloss',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/rentarrears',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/sas',
    sValidator('param', type({ shortName: 'string' })),
    sValidator(
      'query',
      type({
        token: 'string',
        yearEnd: type('string')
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
    '/v2/customer/:shortName/landlord/settings',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/summary',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancy',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string', tenancyID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/landlord/tenancy/maintenance/preference',
    sValidator('param', type({ shortName: 'string' })),
    sValidator(
      'query',
      type({ token: 'string', tenancyID: 'string', name: 'string', notes: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancyagreement',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string', tenancyID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/photo/download',
    sValidator('param', type({ shortName: 'string' })),
    sValidator(
      'query',
      type({
        token: 'string',
        photoID: 'string',
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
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
    '/v2/customer/:shortName/property/:propertyID/photos',
    sValidator('param', type({ shortName: 'string', propertyID: 'string' })),
    sValidator(
      'query',
      type({
        token: 'string',
        offset: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        count: type('string')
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
    '/v2/customer/:shortName/session',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ username: 'string', password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customer/:shortName/session',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/createlandlordlogin',
    sValidator('param', type({ shortName: 'string' })),
    sValidator(
      'query',
      type({
        email: 'string',
        title: 'string',
        forename: 'string',
        surname: 'string',
        propertyAddress: 'string',
        contactDetails: 'string',
        'branchID?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customer/:shortName/session/password',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ token: 'string', oldPassword: 'string', newPassword: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/resetpassword',
    sValidator('param', type({ shortName: 'string' })),
    sValidator('query', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
