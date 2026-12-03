import { t, type UnwrapSchema } from 'elysia'

export const VolumesModel = {
  listVolumesQuery: t.Object({
    catalog_name: t.String(),
    schema_name: t.String(),
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 10000 })),
    page_token: t.Optional(t.String()),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  getVolumeParams: t.Object({ name: t.String() }),
  getVolumeQuery: t.Object({ include_browse: t.Optional(t.Boolean({ default: false })) }),
  deleteVolumeParams: t.Object({ name: t.String() }),
  deleteVolumeResponse200: t.Unknown(),
  updateVolumeParams: t.Object({ name: t.String() }),
} as const

export type VolumesModel = {
  [k in keyof typeof VolumesModel]: UnwrapSchema<(typeof VolumesModel)[k]>
}
