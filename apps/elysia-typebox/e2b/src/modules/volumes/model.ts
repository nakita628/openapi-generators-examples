import { t, type UnwrapSchema } from 'elysia'
import { VolumeSchema } from '../../components/schemas'

export const VolumesModel = {
  getVolumesResponse200: t.Array(VolumeSchema),
  getVolumesByVolumeIDParams: t.Object({ volumeID: t.String() }),
  deleteVolumesByVolumeIDParams: t.Object({ volumeID: t.String() }),
} as const

export type VolumesModel = {
  [k in keyof typeof VolumesModel]: UnwrapSchema<(typeof VolumesModel)[k]>
}
