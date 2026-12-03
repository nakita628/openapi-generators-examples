import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  status_call_api_v1_status_call_getQuery: t.Object({ query: t.String({ title: 'Query' }) }),
  status_sku_api_v1_status_sku_getQuery: t.Object({ query: t.String({ title: 'Query' }) }),
  verify_name_api_v1_verify_name_getQuery: t.Object({
    query: t.String({ title: 'Query' }),
    state: t.Optional(t.String({ title: 'State' })),
    city: t.Optional(t.String({ title: 'City' })),
  }),
  verify_business_api_v1_verify_phone_getQuery: t.Object({
    query: t.String({ title: 'Query' }),
    locking_period: t.Optional(t.Unknown()),
  }),
  verify_sku_api_v1_verify_sku_getQuery: t.Object({
    query: t.String({ title: 'Query' }),
    locking_period: t.Optional(t.Unknown()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
