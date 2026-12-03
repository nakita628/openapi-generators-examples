import { t, type UnwrapSchema } from 'elysia'

export const ClassifyModel = {
  ClassifyImageParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  ClassifyImageQuery: t.Object({ application: t.Optional(t.String()) }),
  ClassifyImageBody: t.Form({
    imageData: t.File({
      description:
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
    }),
  }),
  ClassifyImageWithNoStoreParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  ClassifyImageWithNoStoreQuery: t.Object({ application: t.Optional(t.String()) }),
  ClassifyImageWithNoStoreBody: t.Form({
    imageData: t.File({
      description:
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
    }),
  }),
  ClassifyImageUrlParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  ClassifyImageUrlQuery: t.Object({ application: t.Optional(t.String()) }),
  ClassifyImageUrlWithNoStoreParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    publishedName: t.String(),
  }),
  ClassifyImageUrlWithNoStoreQuery: t.Object({ application: t.Optional(t.String()) }),
} as const

export type ClassifyModel = {
  [k in keyof typeof ClassifyModel]: UnwrapSchema<(typeof ClassifyModel)[k]>
}
