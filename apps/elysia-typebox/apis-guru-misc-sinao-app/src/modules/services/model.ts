import { t, type UnwrapSchema } from 'elysia'

export const ServicesModel = {
  adminPurchaseCollectorPushQuery: t.Object({
    app_identifiant: t.String(),
    collector_key: t.String(),
    invoice: t.File(),
  }),
  servicesViesGetParams: t.Object({ siren: t.String() }),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
