import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccessTokenValidationRequestSchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  PayorCreateApiKeyRequestSchema,
  PayorCreateApplicationRequestSchema,
  PayorEmailOptOutRequestSchema,
  PayorLogoRequestSchema,
  ResetPasswordRequestSchema,
  SetNotificationsRequestSchema,
  UpdateWebhookRequestSchema,
  WithdrawPaymentRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post('/v1/authenticate', sValidator('query', type({ 'grant_type?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/deltas/fundings',
    sValidator(
      'query',
      type({
        payorId: 'string.uuid',
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/payments',
    sValidator(
      'query',
      type({
        payorId: 'string.uuid',
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fundings/:fundingId',
    sValidator('param', type({ fundingId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/logout', (c) => { throw new Error('Not implemented') })
  .post('/v1/password/reset', sValidator('json', ResetPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/paymentChannelRules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/paymentaudit/fundings',
    sValidator(
      'query',
      type({
        payorId: 'string.uuid',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentaudit/payoutStatistics',
    sValidator('query', type({ 'payorId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/withdraw',
    sValidator('param', type({ paymentId: 'string.uuid' })),
    sValidator('json', WithdrawPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payorLinks',
    sValidator(
      'query',
      type({
        'descendantsOfPayor?': 'string.uuid',
        'parentOfPayor?': 'string.uuid',
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/payorLinks', sValidator('json', CreatePayorLinkRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/payors/:payorId', sValidator('param', type({ payorId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/payors/:payorId/applications',
    sValidator('param', type({ payorId: 'string.uuid' })),
    sValidator('json', PayorCreateApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/applications/:applicationId/keys',
    sValidator('param', type({ payorId: 'string.uuid', applicationId: 'string.uuid' })),
    sValidator('json', PayorCreateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payors/:payorId/branding',
    sValidator('param', type({ payorId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/branding/logos',
    sValidator('param', type({ payorId: 'string.uuid' })),
    sValidator('form', PayorLogoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/reminderEmailsUpdate',
    sValidator('param', type({ payorId: 'string.uuid' })),
    sValidator('json', PayorEmailOptOutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sourceAccounts/:sourceAccountId/notifications',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    sValidator('json', SetNotificationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/supportedCountries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/validate',
    sValidator('header', type({ 'authorization?': 'string' })),
    sValidator('json', AccessTokenValidationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        payorId: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/webhooks', sValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string.uuid' })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId/ping',
    sValidator('param', type({ webhookId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
