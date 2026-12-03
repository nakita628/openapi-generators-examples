import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BankAccountCreatePlainSchema,
  BankAccountUpdatePlainSchema,
  PayPalAccountSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardUpdatePlainSchema,
  PaymentInstrumentCreateTokenSchema,
  PaymentInstrumentUpdateTokenSchema,
  ResourceIdSchema,
} from '../components'

export const paymentInstrumentsHandler = new Hono()
  .get(
    '/payment-instruments',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          q: v.string(),
          expand: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-instruments',
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator(
      'json',
      v.union([
        PaymentInstrumentCreateTokenSchema,
        PaymentCardCreatePlainSchema,
        BankAccountCreatePlainSchema,
        PayPalAccountSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment-instruments/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-instruments/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator(
      'json',
      v.union([
        PaymentInstrumentUpdateTokenSchema,
        PaymentCardUpdatePlainSchema,
        BankAccountUpdatePlainSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-instruments/:id/deactivation',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
