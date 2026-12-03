import { t, type UnwrapSchema } from 'elysia'

export const IntegrationsModel = {
  integrations_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
