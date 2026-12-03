import { t, type UnwrapSchema } from 'elysia'
import { DockerRegistrySchema } from '../../components/schemas'

export const DockerRegistryModel = {
  listRegistriesHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  listRegistriesResponse200: t.Array(DockerRegistrySchema),
  createRegistryHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getTransientPushAccessQuery: t.Object({ regionId: t.Optional(t.String()) }),
  getTransientPushAccessHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getRegistryParams: t.Object({ id: t.String() }),
  getRegistryHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  deleteRegistryParams: t.Object({ id: t.String() }),
  deleteRegistryHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  updateRegistryParams: t.Object({ id: t.String() }),
  updateRegistryHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
} as const

export type DockerRegistryModel = {
  [k in keyof typeof DockerRegistryModel]: UnwrapSchema<(typeof DockerRegistryModel)[k]>
}
