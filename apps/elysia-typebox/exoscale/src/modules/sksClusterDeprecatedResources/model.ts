import { t, type UnwrapSchema } from 'elysia'
import { SksClusterDeprecatedResourceSchema } from '../../components/schemas'

export const SksClusterDeprecatedResourcesModel = {
  listSksClusterDeprecatedResourcesParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listSksClusterDeprecatedResourcesResponse200: t.Array(SksClusterDeprecatedResourceSchema),
} as const

export type SksClusterDeprecatedResourcesModel = {
  [k in keyof typeof SksClusterDeprecatedResourcesModel]: UnwrapSchema<
    (typeof SksClusterDeprecatedResourcesModel)[k]
  >
}
