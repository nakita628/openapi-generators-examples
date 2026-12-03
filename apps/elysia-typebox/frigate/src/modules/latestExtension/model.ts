import { t, type UnwrapSchema } from 'elysia'

export const LatestExtensionModel = {
  latest_frame__camera_name__latest__extension__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    extension: t.UnionEnum(['webp', 'png', 'jpg', 'jpeg'], {
      title: 'Extension',
      default: undefined,
    }),
  }),
  latest_frame__camera_name__latest__extension__getQuery: t.Object({
    bbox: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Bbox' }),
    ),
    timestamp: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Timestamp' }),
    ),
    zones: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Zones' }),
    ),
    mask: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Mask' }),
    ),
    motion: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Motion' }),
    ),
    paths: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Paths' }),
    ),
    regions: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Regions' }),
    ),
    quality: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Quality',
        default: 70,
      }),
    ),
    height: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Height' }),
    ),
    store: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Store' }),
    ),
  }),
  latest_frame__camera_name__latest__extension__getResponse200: t.Unknown(),
} as const

export type LatestExtensionModel = {
  [k in keyof typeof LatestExtensionModel]: UnwrapSchema<(typeof LatestExtensionModel)[k]>
}
