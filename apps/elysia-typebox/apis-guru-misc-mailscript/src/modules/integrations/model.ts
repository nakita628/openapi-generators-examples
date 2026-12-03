import { t, type UnwrapSchema } from 'elysia'

export const IntegrationsModel = {
  deleteIntegrationParams: t.Object({ integration: t.String() }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
