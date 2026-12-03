import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  postApiDelete_picQuery: t.Object({
    id_search: t.Optional(t.String()),
    id_pic: t.Optional(t.String()),
  }),
  postApiUpload_picBody: t.Form({
    id_search: t.Optional(t.String()),
    images: t.Optional(t.Files()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
