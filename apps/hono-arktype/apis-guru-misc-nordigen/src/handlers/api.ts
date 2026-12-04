import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreditorAccountWriteRequestSchema,
  EndUserAgreementRequestSchema,
  EnduserAcceptanceDetailsRequestSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaymentWriteRequestSchema,
  RequisitionV2RequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/accounts/premium/:id/transactions/',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('A UUID string identifying this account.') }),
    ),
    sValidator(
      'query',
      type({
        'country?': 'string',
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('A UUID string identifying this account.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/balances/',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('A UUID string identifying this account.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/details/',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('A UUID string identifying this account.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/transactions/',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('A UUID string identifying this account.') }),
    ),
    sValidator(
      'query',
      type({
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/agreements/enduser/',
    sValidator('json', EndUserAgreementRequestSchema),
    sValidator(
      'form',
      type({
        'access_scope?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('unknown[]'),
            ).array(),
          )
          .describe(
            "Array containing one or several values of ['balances', 'details', 'transactions']",
          ),
        'access_valid_for_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 90')
          .describe('Number of days from acceptance that the access can be used.'),
        institution_id: type('string').describe('an Institution ID for this EUA'),
        'max_historical_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 730')
          .describe('Maximum number of days of transaction data to retrieve.'),
      }).describe('EndUserAgreement.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/agreements/enduser/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agreements/enduser/:id/accept/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', EnduserAcceptanceDetailsRequestSchema),
    sValidator('form', EnduserAcceptanceDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/',
    sValidator('query', type({ 'country?': 'string', 'payments_enabled?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/institutions/:id/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/payments/',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/',
    sValidator('json', PaymentWriteRequestSchema),
    sValidator('form', PaymentWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/payments/account/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/payments/creditors/',
    sValidator(
      'query',
      type({
        'account?': 'string',
        'address_country?': 'string',
        'agent?': 'string',
        'currency?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'name?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/creditors/',
    sValidator('json', CreditorAccountWriteRequestSchema),
    sValidator('form', CreditorAccountWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/creditors/:id/',
    sValidator('param', type({ id: type('string.uuid').describe('Unique entry ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/creditors/:id/',
    sValidator('param', type({ id: type('string.uuid').describe('Unique entry ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/fields/:institution_id/',
    sValidator('param', type({ institution_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/:id/',
    sValidator('param', type({ id: type('string.uuid').describe('Unique entry ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/:id/',
    sValidator('param', type({ id: type('string.uuid').describe('Unique entry ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/requisitions/',
    sValidator('json', RequisitionV2RequestSchema),
    sValidator(
      'form',
      type({
        'account_selection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('option to enable account selection view for the end user'),
        'agreement?': type('string.uuid').describe('EUA associated with this requisition'),
        institution_id: type('string').describe('an Institution ID for this Requisition'),
        redirect: type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('redirect URL to your application after end-user authorization with ASPSP'),
        'redirect_immediate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('enable redirect back to the client after account list received'),
        'reference?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('additional ID to identify the end user'),
        'ssn?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('optional SSN field to verify ownership of the account'),
        'user_language?': type('string')
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
          .describe('A two-letter country code (ISO 639-1)'),
      }).describe('RequisitionV2Serializer.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/requisitions/:id/', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/requisitions/:id/', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/token/new/',
    sValidator('json', JWTObtainPairRequestSchema),
    sValidator('form', JWTObtainPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/refresh/',
    sValidator('json', JWTRefreshRequestSchema),
    sValidator('form', JWTRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
