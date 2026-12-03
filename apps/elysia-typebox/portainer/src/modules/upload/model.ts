import { t, type UnwrapSchema } from 'elysia'

export const UploadModel = {
  UploadTLSParams: t.Object({
    certificate: t.UnionEnum(['ca', 'cert', 'key'], { default: undefined }),
  }),
  UploadTLSBody: t.Form({
    folder: t.String({
      description: 'Folder where the TLS file will be stored. Will be created if not existing',
    }),
    file: t.File({ description: 'The file to upload' }),
  }),
} as const

export type UploadModel = { [k in keyof typeof UploadModel]: UnwrapSchema<(typeof UploadModel)[k]> }
