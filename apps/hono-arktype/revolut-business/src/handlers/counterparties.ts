import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BankCountryCodeSchema,
  UpdateCounterpartyPaymentMethodRequestSchema,
  CurrencySchema,
} from '../components'

export const counterpartiesHandler = new Hono()
  .get(
    '/counterparties',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'account_no?': 'string',
        'sort_code?': 'string',
        'iban?': 'string',
        'bic?': 'string',
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/counterparties/countries',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/counterparties/fields',
    sValidator(
      'query',
      type({
        country: BankCountryCodeSchema,
        currency: CurrencySchema,
        recipient_type: "'personal' | 'business'",
        'route?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/counterparties/:counterparty_id/payment-methods/:payment_method_id',
    sValidator('param', type({ counterparty_id: 'string.uuid', payment_method_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', UpdateCounterpartyPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
