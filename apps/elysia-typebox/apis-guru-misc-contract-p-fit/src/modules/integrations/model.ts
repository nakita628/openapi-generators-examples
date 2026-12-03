import { t, type UnwrapSchema } from 'elysia'

export const IntegrationsModel = {
  get_integration_resourceParams: t.Object({ integration_id: t.String() }),
  delete_integration_resourceParams: t.Object({ integration_id: t.String() }),
  patch_integration_resourceParams: t.Object({ integration_id: t.String() }),
  get_email_integration_activation_resourceParams: t.Object({ integration_id: t.String() }),
  get_email_integration_activation_resourceQuery: t.Object({ secret: t.String() }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
