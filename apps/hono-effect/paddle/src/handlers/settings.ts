import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BalanceCurrencyUpdateSchema,
  CheckoutFeaturesUpdateSchema,
  CheckoutPaymentMethodSettingsUpdateSchema,
  CheckoutRecoveryUpdateSchema,
  CheckoutStylesOverlayUpdateSchema,
  CheckoutUrlUpdateSchema,
  CurrencyConversionsUpdateSchema,
  StatementDescriptorSettingsUpdateSchema,
  TaxSettingsUpdateSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get('/settings/balance-currency', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/balance-currency',
    sValidator('json', Schema.toStandardSchemaV1(BalanceCurrencyUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-features', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-features',
    sValidator('json', Schema.toStandardSchemaV1(CheckoutFeaturesUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-payment-methods', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-payment-methods',
    sValidator('json', Schema.toStandardSchemaV1(CheckoutPaymentMethodSettingsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-recovery', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-recovery',
    sValidator('json', Schema.toStandardSchemaV1(CheckoutRecoveryUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-styles-overlay', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-styles-overlay',
    sValidator('json', Schema.toStandardSchemaV1(CheckoutStylesOverlayUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-url', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-url',
    sValidator('json', Schema.toStandardSchemaV1(CheckoutUrlUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/currency-conversions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/currency-conversions',
    sValidator('json', Schema.toStandardSchemaV1(CurrencyConversionsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/statement-descriptor', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/statement-descriptor',
    sValidator('json', Schema.toStandardSchemaV1(StatementDescriptorSettingsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/tax', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/tax',
    sValidator('json', Schema.toStandardSchemaV1(TaxSettingsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
