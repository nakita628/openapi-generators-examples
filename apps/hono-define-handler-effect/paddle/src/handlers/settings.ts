import { Hono } from 'hono'
import {
  getSettingsBalanceCurrencyHandler,
  patchSettingsBalanceCurrencyHandler,
  getSettingsCheckoutFeaturesHandler,
  patchSettingsCheckoutFeaturesHandler,
  getSettingsCheckoutPaymentMethodsHandler,
  patchSettingsCheckoutPaymentMethodsHandler,
  getSettingsCheckoutRecoveryHandler,
  patchSettingsCheckoutRecoveryHandler,
  getSettingsCheckoutStylesOverlayHandler,
  patchSettingsCheckoutStylesOverlayHandler,
  getSettingsCheckoutUrlHandler,
  patchSettingsCheckoutUrlHandler,
  getSettingsCurrencyConversionsHandler,
  patchSettingsCurrencyConversionsHandler,
  getSettingsStatementDescriptorHandler,
  patchSettingsStatementDescriptorHandler,
  getSettingsTaxHandler,
  patchSettingsTaxHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/balance-currency',
    getSettingsBalanceCurrencyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/balance-currency',
    patchSettingsBalanceCurrencyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/checkout-features',
    getSettingsCheckoutFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/checkout-features',
    patchSettingsCheckoutFeaturesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/checkout-payment-methods',
    getSettingsCheckoutPaymentMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/checkout-payment-methods',
    patchSettingsCheckoutPaymentMethodsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/checkout-recovery',
    getSettingsCheckoutRecoveryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/checkout-recovery',
    patchSettingsCheckoutRecoveryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/checkout-styles-overlay',
    getSettingsCheckoutStylesOverlayHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/checkout-styles-overlay',
    patchSettingsCheckoutStylesOverlayHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/checkout-url',
    getSettingsCheckoutUrlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/checkout-url',
    patchSettingsCheckoutUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currency-conversions',
    getSettingsCurrencyConversionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/currency-conversions',
    patchSettingsCurrencyConversionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/statement-descriptor',
    getSettingsStatementDescriptorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/statement-descriptor',
    patchSettingsStatementDescriptorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/tax',
    getSettingsTaxHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/tax',
    patchSettingsTaxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
