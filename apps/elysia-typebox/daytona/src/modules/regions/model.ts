import { t, type UnwrapSchema } from 'elysia'
import { RegionSchema } from '../../components/schemas'

export const RegionsModel = {
  listAvailableRegionsHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  listAvailableRegionsResponse200: t.Array(RegionSchema),
  createRegionHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getRegionByIdParams: t.Object({ id: t.String() }),
  getRegionByIdHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  deleteRegionParams: t.Object({ id: t.String() }),
  deleteRegionHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  updateRegionParams: t.Object({ id: t.String() }),
  updateRegionHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  regenerateProxyApiKeyParams: t.Object({ id: t.String() }),
  regenerateProxyApiKeyHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  regenerateSshGatewayApiKeyParams: t.Object({ id: t.String() }),
  regenerateSshGatewayApiKeyHeaders: t.Object({
    'x-daytona-organization-id': t.Optional(t.String()),
  }),
  regenerateSnapshotManagerCredentialsParams: t.Object({ id: t.String() }),
  regenerateSnapshotManagerCredentialsHeaders: t.Object({
    'x-daytona-organization-id': t.Optional(t.String()),
  }),
} as const

export type RegionsModel = {
  [k in keyof typeof RegionsModel]: UnwrapSchema<(typeof RegionsModel)[k]>
}
