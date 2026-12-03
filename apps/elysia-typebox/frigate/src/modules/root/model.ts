import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  mjpeg_feed__camera_name__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
  }),
  mjpeg_feed__camera_name__getQuery: t.Object({
    fps: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Fps', default: 3 })),
    height: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Height', default: 360 })),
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
    regions: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Regions' }),
    ),
  }),
  mjpeg_feed__camera_name__getResponse200: t.Unknown(),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
