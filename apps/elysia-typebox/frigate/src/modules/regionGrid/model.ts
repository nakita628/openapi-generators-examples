import { t, type UnwrapSchema } from 'elysia'

export const RegionGridModel = {
  clear_region_grid__camera_name__region_grid_deleteParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
  }),
  clear_region_grid__camera_name__region_grid_deleteResponse200: t.Unknown(),
} as const

export type RegionGridModel = {
  [k in keyof typeof RegionGridModel]: UnwrapSchema<(typeof RegionGridModel)[k]>
}
