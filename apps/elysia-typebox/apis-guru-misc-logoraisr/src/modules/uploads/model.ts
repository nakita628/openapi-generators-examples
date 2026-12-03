import { t, type UnwrapSchema } from 'elysia'

export const UploadsModel = {
  uploads_createBody: t.Form({
    file: t.File({
      description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
    }),
  }),
} as const

export type UploadsModel = {
  [k in keyof typeof UploadsModel]: UnwrapSchema<(typeof UploadsModel)[k]>
}
