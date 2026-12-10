import { t, type UnwrapSchema } from 'elysia'
import { ResourceSchema } from '../../components/schemas'

export const ResourcesModel = {
  GetResourceParams: t.Object({ name: t.String() }),
  GetResourcesByServiceParams: t.Object({ serviceId: t.String() }),
  GetResourcesByServiceResponse200: t.Array(ResourceSchema),
} as const

export type ResourcesModel = {
  [k in keyof typeof ResourcesModel]: UnwrapSchema<(typeof ResourcesModel)[k]>
}
