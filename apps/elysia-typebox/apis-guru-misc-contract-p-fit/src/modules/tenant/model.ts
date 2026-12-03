import { t, type UnwrapSchema } from 'elysia'

export const TenantModel = {
  patch_activate_tenant_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type TenantModel = { [k in keyof typeof TenantModel]: UnwrapSchema<(typeof TenantModel)[k]> }
