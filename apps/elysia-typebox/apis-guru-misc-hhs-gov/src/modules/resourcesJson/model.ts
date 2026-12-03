import { t, type UnwrapSchema } from 'elysia'
import { ResourceWrappedSchema } from '../../components/schemas'

export const ResourcesJsonModel = {
  getResourcesJsonQuery: t.Object({ q: t.String() }),
  getResourcesJsonResponse200: t.Array(ResourceWrappedSchema, { title: 'ArrayOfResources' }),
} as const

export type ResourcesJsonModel = {
  [k in keyof typeof ResourcesJsonModel]: UnwrapSchema<(typeof ResourcesJsonModel)[k]>
}
