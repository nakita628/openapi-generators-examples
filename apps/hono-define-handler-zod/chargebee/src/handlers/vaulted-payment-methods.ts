import { Hono } from 'hono'
import { getVaultedPaymentMethodsVaultedPaymentMethodIdHandler } from '../routes'

export const vaultedPaymentMethodsHandler = new Hono().get(
  '/vaulted_payment_methods/:vaulted-payment-method-id',
  getVaultedPaymentMethodsVaultedPaymentMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
