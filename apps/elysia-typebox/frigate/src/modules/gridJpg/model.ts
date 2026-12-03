import { t, type UnwrapSchema } from 'elysia'

export const GridJpgModel = {
  grid_snapshot__camera_name__grid_jpg_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
  }),
  grid_snapshot__camera_name__grid_jpg_getQuery: t.Object({
    color: t.Optional(t.String({ title: 'Color', default: 'green' })),
    font_scale: t.Optional(t.Number({ title: 'Font Scale', default: 0.5 })),
  }),
  grid_snapshot__camera_name__grid_jpg_getResponse200: t.Unknown(),
} as const

export type GridJpgModel = {
  [k in keyof typeof GridJpgModel]: UnwrapSchema<(typeof GridJpgModel)[k]>
}
