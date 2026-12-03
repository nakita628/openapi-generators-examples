import { t, type UnwrapSchema } from 'elysia'
import {
  BalanceCurrencySchema,
  CheckoutFeaturesSchema,
  CheckoutPaymentMethodSettingsSchema,
  CheckoutRecoverySchema,
  CheckoutStylesOverlaySchema,
  CheckoutUrlSchema,
  CurrencyConversionsSchema,
  MetaSchema,
  StatementDescriptorSettingsSchema,
  TaxSettingsSchema,
} from '../../components/schemas'

export const SettingsModel = {
  getBalanceCurrencyResponse200: t.Object({ data: BalanceCurrencySchema, meta: MetaSchema }),
  updateBalanceCurrencyResponse200: t.Object({ data: BalanceCurrencySchema, meta: MetaSchema }),
  getCheckoutFeaturesResponse200: t.Object({ data: CheckoutFeaturesSchema, meta: MetaSchema }),
  updateCheckoutFeaturesResponse200: t.Object({ data: CheckoutFeaturesSchema, meta: MetaSchema }),
  getCheckoutPaymentMethodSettingsResponse200: t.Object({
    data: CheckoutPaymentMethodSettingsSchema,
    meta: MetaSchema,
  }),
  updateCheckoutPaymentMethodSettingsResponse200: t.Object({
    data: CheckoutPaymentMethodSettingsSchema,
    meta: MetaSchema,
  }),
  getCheckoutRecoveryResponse200: t.Object({ data: CheckoutRecoverySchema, meta: MetaSchema }),
  updateCheckoutRecoveryResponse200: t.Object({ data: CheckoutRecoverySchema, meta: MetaSchema }),
  getCheckoutStylesOverlayResponse200: t.Object({
    data: CheckoutStylesOverlaySchema,
    meta: MetaSchema,
  }),
  updateCheckoutStylesOverlayResponse200: t.Object({
    data: CheckoutStylesOverlaySchema,
    meta: MetaSchema,
  }),
  getCheckoutUrlResponse200: t.Object({ data: CheckoutUrlSchema, meta: MetaSchema }),
  updateCheckoutUrlResponse200: t.Object({ data: CheckoutUrlSchema, meta: MetaSchema }),
  getCurrencyConversionsResponse200: t.Object({
    data: CurrencyConversionsSchema,
    meta: MetaSchema,
  }),
  updateCurrencyConversionsResponse200: t.Object({
    data: CurrencyConversionsSchema,
    meta: MetaSchema,
  }),
  getStatementDescriptorSettingsResponse200: t.Object({
    data: StatementDescriptorSettingsSchema,
    meta: MetaSchema,
  }),
  updateStatementDescriptorSettingsResponse200: t.Object({
    data: StatementDescriptorSettingsSchema,
    meta: MetaSchema,
  }),
  getTaxSettingsResponse200: t.Object({ data: TaxSettingsSchema, meta: MetaSchema }),
  updateTaxSettingsResponse200: t.Object({ data: TaxSettingsSchema, meta: MetaSchema }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
