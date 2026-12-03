import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  postApiPricingHubPricesQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  postApiPricingHubPricesHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
