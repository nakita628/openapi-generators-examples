import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v2Handler = new Hono()
  .get(
    '/v2/customer/:shortName/branch/branches',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        count: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/branch/branches/:branchID',
    sValidator('param', v.object({ shortName: v.string(), branchID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/accounting',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/document',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string(), ID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/inventory',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string(), tenancyID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/invoice',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string(), invoiceID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/landlordcrmentries',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/maintenance',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/profitloss',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/rentarrears',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/sas',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator(
      'query',
      v.object({
        token: v.string(),
        yearEnd: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/settings',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/summary',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancy',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string(), tenancyID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/landlord/tenancy/maintenance/preference',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator(
      'query',
      v.object({ token: v.string(), tenancyID: v.string(), name: v.string(), notes: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancyagreement',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string(), tenancyID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/photo/download',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator(
      'query',
      v.object({
        token: v.string(),
        photoID: v.string(),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/property/:propertyID/photos',
    sValidator('param', v.object({ shortName: v.string(), propertyID: v.string() })),
    sValidator(
      'query',
      v.object({
        token: v.string(),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        count: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/session',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ username: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customer/:shortName/session',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/createlandlordlogin',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator(
      'query',
      v.object({
        email: v.string(),
        title: v.string(),
        forename: v.string(),
        surname: v.string(),
        propertyAddress: v.string(),
        contactDetails: v.string(),
        branchID: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customer/:shortName/session/password',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator(
      'query',
      v.object({ token: v.string(), oldPassword: v.string(), newPassword: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/resetpassword',
    sValidator('param', v.object({ shortName: v.string() })),
    sValidator('query', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
