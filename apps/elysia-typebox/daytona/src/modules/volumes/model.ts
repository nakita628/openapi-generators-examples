import { t, type UnwrapSchema } from 'elysia'
import { VolumeDtoSchema } from '../../components/schemas'

export const VolumesModel = {
  listVolumesQuery: t.Object({ includeDeleted: t.Optional(t.Boolean()) }),
  listVolumesHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  listVolumesResponse200: t.Array(VolumeDtoSchema),
  createVolumeHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getVolumeParams: t.Object({ volumeId: t.String() }),
  getVolumeHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  deleteVolumeParams: t.Object({ volumeId: t.String() }),
  deleteVolumeHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getVolumeByNameParams: t.Object({ name: t.String() }),
  getVolumeByNameHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
} as const

export type VolumesModel = {
  [k in keyof typeof VolumesModel]: UnwrapSchema<(typeof VolumesModel)[k]>
}
