import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .patch('/settings/balance-currency', tbValidator('json', BalanceCurrencyUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/checkout-features', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-features',
    tbValidator('json', CheckoutFeaturesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-payment-methods', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-payment-methods',
    tbValidator('json', CheckoutPaymentMethodSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-recovery', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-recovery',
    tbValidator('json', CheckoutRecoveryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-styles-overlay', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/checkout-styles-overlay',
    tbValidator('json', CheckoutStylesOverlayUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/checkout-url', (c) => { throw new Error('Not implemented') })
  .patch('/settings/checkout-url', tbValidator('json', CheckoutUrlUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/currency-conversions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/currency-conversions',
    tbValidator('json', CurrencyConversionsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/statement-descriptor', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/statement-descriptor',
    tbValidator('json', StatementDescriptorSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/tax', (c) => { throw new Error('Not implemented') })
  .patch('/settings/tax', tbValidator('json', TaxSettingsUpdateSchema), (c) => { throw new Error('Not implemented') })
