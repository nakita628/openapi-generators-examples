import { t, type UnwrapSchema } from 'elysia'

export const PtzModel = {
  camera_ptz_info__camera_name__ptz_info_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
  }),
  camera_ptz_info__camera_name__ptz_info_getResponse200: t.Unknown(),
} as const

export type PtzModel = { [k in keyof typeof PtzModel]: UnwrapSchema<(typeof PtzModel)[k]> }
