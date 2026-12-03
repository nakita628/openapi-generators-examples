import { t, type UnwrapSchema } from 'elysia'

export const SsoModel = {
  get_sso_config_resourcesHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  post_sso_config_resourcesHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_sso_config_resourcesParams: t.Object({ sso_config_id: t.String() }),
} as const

export type SsoModel = { [k in keyof typeof SsoModel]: UnwrapSchema<(typeof SsoModel)[k]> }
