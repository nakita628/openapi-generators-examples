import { t, type UnwrapSchema } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'

export const DiscoveryModel = {
  discovery_existsResponse422: t.Array(ErrorModelSchema),
  discovery_receivesResponse422: t.Array(ErrorModelSchema),
} as const

export type DiscoveryModel = {
  [k in keyof typeof DiscoveryModel]: UnwrapSchema<(typeof DiscoveryModel)[k]>
}
