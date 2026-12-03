import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2Handler = new Hono()
  .get(
    '/v2/customer/:shortName/branch/branches',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        count: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/branch/branches/:branchID',
    sValidator('param', z.object({ shortName: z.string(), branchID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/accounting',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/document',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string(), ID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/inventory',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string(), tenancyID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/invoice',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string(), invoiceID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/landlordcrmentries',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/maintenance',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/profitloss',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/rentarrears',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/sas',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator(
      'query',
      z.object({
        token: z.string(),
        yearEnd: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/settings',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/summary',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancy',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string(), tenancyID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/landlord/tenancy/maintenance/preference',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator(
      'query',
      z.object({ token: z.string(), tenancyID: z.string(), name: z.string(), notes: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancyagreement',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string(), tenancyID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/photo/download',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator(
      'query',
      z.object({
        token: z.string(),
        photoID: z.string(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/property/:propertyID/photos',
    sValidator('param', z.object({ shortName: z.string(), propertyID: z.string() })),
    sValidator(
      'query',
      z.object({
        token: z.string(),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        count: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/session',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ username: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customer/:shortName/session',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/createlandlordlogin',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator(
      'query',
      z.object({
        email: z.string(),
        title: z.string(),
        forename: z.string(),
        surname: z.string(),
        propertyAddress: z.string(),
        contactDetails: z.string(),
        branchID: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customer/:shortName/session/password',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator(
      'query',
      z.object({ token: z.string(), oldPassword: z.string(), newPassword: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/resetpassword',
    sValidator('param', z.object({ shortName: z.string() })),
    sValidator('query', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
