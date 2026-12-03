import { t, type UnwrapSchema } from 'elysia'

export const CamerasModel = {
  delete_camera_cameras__camera_name__deleteParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
  }),
  delete_camera_cameras__camera_name__deleteQuery: t.Object({
    delete_exports: t.Optional(t.Boolean({ title: 'Delete Exports', default: false })),
  }),
  delete_camera_cameras__camera_name__deleteResponse200: t.Unknown(),
} as const

export type CamerasModel = {
  [k in keyof typeof CamerasModel]: UnwrapSchema<(typeof CamerasModel)[k]>
}
