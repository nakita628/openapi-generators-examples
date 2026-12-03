import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .patch('/settings/balance-currency', sValidator('json', BalanceCurrencyUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/checkout-features', (c) => { throw new Error('Not implemented') })
  .patch('/settings/checkout-features', sValidator('json', CheckoutFeaturesUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/checkout-payment-methods', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-payment-methods',
    sValidator('json', CheckoutPaymentMethodSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-recovery', (c) => { throw new Error('Not implemented') })
  .patch('/settings/checkout-recovery', sValidator('json', CheckoutRecoveryUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/checkout-styles-overlay', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-styles-overlay',
    sValidator('json', CheckoutStylesOverlayUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-url', (c) => { throw new Error('Not implemented') })
  .patch('/settings/checkout-url', sValidator('json', CheckoutUrlUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/currency-conversions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/currency-conversions',
    sValidator('json', CurrencyConversionsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/statement-descriptor', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/statement-descriptor',
    sValidator('json', StatementDescriptorSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/tax', (c) => { throw new Error('Not implemented') })
  .patch('/settings/tax', sValidator('json', TaxSettingsUpdateSchema), (c) => { throw new Error('Not implemented') })
