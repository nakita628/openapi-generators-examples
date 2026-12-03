import { t, type UnwrapSchema } from 'elysia'
import { PortainerRegistrySchema } from '../../components/schemas'

export const RegistriesModel = {
  RegistryListResponse200: t.Array(PortainerRegistrySchema),
  RegistryInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  RegistryUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  RegistryDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  RegistryConfigureParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type RegistriesModel = {
  [k in keyof typeof RegistriesModel]: UnwrapSchema<(typeof RegistriesModel)[k]>
}
