import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  getIntegrationBrandingParams: t.Object({ platformKey: t.String() }),
  getSyncFlowUrlParams: t.Object({ commerceKey: t.String(), accountingKey: t.String() }),
  getSyncFlowUrlQuery: t.Object({ merchantIdentifier: t.Optional(t.String()) }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
