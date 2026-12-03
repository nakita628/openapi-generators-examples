import { t, type UnwrapSchema } from 'elysia'
import { ServiceSchema } from '../../components/schemas'

export const ServicesModel = {
  getServicesQuery: t.Object({ search: t.Optional(t.String()) }),
  getServicesResponse200: t.Array(ServiceSchema),
  showServiceParams: t.Object({ addonName: t.String() }),
  showServiceManifestParams: t.Object({ addonName: t.String() }),
  showServiceManifestResponse201: t.Object({}),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
