import { t, type UnwrapSchema } from 'elysia'

export const RegistriesModel = {
  list_registriesHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  create_registryQuery: t.Object({ validate: t.Optional(t.Boolean()) }),
  create_registryHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_registryParams: t.Object({ registry: t.String() }),
  get_registryHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  update_registryParams: t.Object({ registry: t.String() }),
  update_registryQuery: t.Object({ validate: t.Optional(t.Boolean()) }),
  update_registryHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_registryParams: t.Object({ registry: t.String() }),
  delete_registryHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
} as const

export type RegistriesModel = {
  [k in keyof typeof RegistriesModel]: UnwrapSchema<(typeof RegistriesModel)[k]>
}
