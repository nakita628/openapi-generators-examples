import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  ConfigExternalPriceSourceQuery: t.Object({
    an: t.Optional(t.String({ example: 'apiexamples' })),
  }),
  ConfigExternalPriceSourceHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
