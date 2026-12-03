import { t, type UnwrapSchema } from 'elysia'

export const CheckoutModel = {
  getCheckoutByTenantByCheckoutIdParams: t.Object({ tenant: t.String(), checkoutId: t.String() }),
  getCheckoutByTenantByCheckoutIdHeaders: t.Object({ 'user-agent': t.String() }),
  patchCheckoutByTenantByCheckoutIdParams: t.Object({ tenant: t.String(), checkoutId: t.String() }),
  patchCheckoutByTenantByCheckoutIdHeaders: t.Object({ 'user-agent': t.String() }),
  getCheckoutByTenantByCheckoutIdFulfilmentAvailabletimesParams: t.Object({
    tenant: t.String(),
    checkoutId: t.String(),
  }),
  getCheckoutByTenantByCheckoutIdFulfilmentAvailabletimesHeaders: t.Object({
    'user-agent': t.String(),
  }),
} as const

export type CheckoutModel = {
  [k in keyof typeof CheckoutModel]: UnwrapSchema<(typeof CheckoutModel)[k]>
}
