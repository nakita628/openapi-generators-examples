import { t, type UnwrapSchema } from 'elysia'

export const CameraModel = {
  camera_set_camera__camera_name__set__feature___sub_command__putParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    feature: t.String({ title: 'Feature' }),
    sub_command: t.Union([t.String(), t.Null()], { title: 'Sub Command' }),
  }),
  camera_set_camera__camera_name__set__feature___sub_command__putResponse200: t.Unknown(),
  camera_set_camera__camera_name__set__feature__putParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    feature: t.String({ title: 'Feature' }),
  }),
  camera_set_camera__camera_name__set__feature__putQuery: t.Object({
    sub_command: t.Optional(t.Union([t.String(), t.Null()], { title: 'Sub Command' })),
  }),
  camera_set_camera__camera_name__set__feature__putResponse200: t.Unknown(),
} as const

export type CameraModel = { [k in keyof typeof CameraModel]: UnwrapSchema<(typeof CameraModel)[k]> }
