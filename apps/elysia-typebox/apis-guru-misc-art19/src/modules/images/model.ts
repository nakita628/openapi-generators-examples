import { t, type UnwrapSchema } from 'elysia'

export const ImagesModel = {
  getImagesQuery: t.Object({
    'ids[]': t.Array(t.String({ format: 'uuid' }), { uniqueItems: true }),
  }),
  getImagesByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
