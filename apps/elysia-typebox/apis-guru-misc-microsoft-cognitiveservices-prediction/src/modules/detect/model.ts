import { t, type UnwrapSchema } from 'elysia'

export const DetectModel = {
  DetectImageParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  DetectImageQuery: t.Object({ application: t.Optional(t.String()) }),
  DetectImageBody: t.Form({
    imageData: t.File({
      description:
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
    }),
  }),
  DetectImageWithNoStoreParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  DetectImageWithNoStoreQuery: t.Object({ application: t.Optional(t.String()) }),
  DetectImageWithNoStoreBody: t.Form({
    imageData: t.File({
      description:
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
    }),
  }),
  DetectImageUrlParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  DetectImageUrlQuery: t.Object({ application: t.Optional(t.String()) }),
  DetectImageUrlWithNoStoreParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  DetectImageUrlWithNoStoreQuery: t.Object({ application: t.Optional(t.String()) }),
} as const

export type DetectModel = { [k in keyof typeof DetectModel]: UnwrapSchema<(typeof DetectModel)[k]> }
