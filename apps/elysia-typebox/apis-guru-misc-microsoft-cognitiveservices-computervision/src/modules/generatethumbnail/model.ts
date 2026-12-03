import { t, type UnwrapSchema } from 'elysia'

export const GeneratethumbnailModel = {
  GenerateThumbnailQuery: t.Object({
    width: t.Integer({ format: 'int32', minimum: 1, maximum: 1024 }),
    height: t.Integer({ format: 'int32', minimum: 1, maximum: 1024 }),
    smartCropping: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type GeneratethumbnailModel = {
  [k in keyof typeof GeneratethumbnailModel]: UnwrapSchema<(typeof GeneratethumbnailModel)[k]>
}
