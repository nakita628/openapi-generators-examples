import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v2Handler = new Hono()
  .get(
    '/v2/customer/:shortName/branch/branches',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        count: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/branch/branches/:branchID',
    tbValidator('param', Type.Object({ shortName: Type.String(), branchID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/accounting',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/document',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String(), ID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/inventory',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String(), tenancyID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/invoice',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String(), invoiceID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/landlordcrmentries',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/maintenance',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/profitloss',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/rentarrears',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/sas',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        yearEnd: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/settings',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/summary',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancy',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String(), tenancyID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/landlord/tenancy/maintenance/preference',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        tenancyID: Type.String(),
        name: Type.String(),
        notes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancyagreement',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String(), tenancyID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/photo/download',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        photoID: Type.String(),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/property/:propertyID/photos',
    tbValidator('param', Type.Object({ shortName: Type.String(), propertyID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        count: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/session',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ username: Type.String(), password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customer/:shortName/session',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/createlandlordlogin',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        email: Type.String(),
        title: Type.String(),
        forename: Type.String(),
        surname: Type.String(),
        propertyAddress: Type.String(),
        contactDetails: Type.String(),
        branchID: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customer/:shortName/session/password',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ token: Type.String(), oldPassword: Type.String(), newPassword: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/resetpassword',
    tbValidator('param', Type.Object({ shortName: Type.String() })),
    tbValidator('query', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
