import { t, type UnwrapSchema } from 'elysia'

export const UploadModel = {
  uploadPhotoBody: t.Form({
    api_key: t.String(),
    content_type: t.Optional(t.UnionEnum(['1', '2', '3'], { default: undefined })),
    description: t.Optional(t.String()),
    hidden: t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    is_family: t.Optional(t.UnionEnum(['0', '1'], { default: undefined })),
    is_friend: t.Optional(t.UnionEnum(['0', '1'], { default: undefined })),
    is_public: t.Optional(t.UnionEnum(['0', '1'], { default: undefined })),
    photo: t.File(),
    safety_level: t.Optional(t.UnionEnum(['1', '2', '3'], { default: undefined })),
    tags: t.Optional(t.String()),
    title: t.Optional(t.String()),
  }),
  uploadPhotoResponse200: t.Object({}),
} as const

export type UploadModel = { [k in keyof typeof UploadModel]: UnwrapSchema<(typeof UploadModel)[k]> }
