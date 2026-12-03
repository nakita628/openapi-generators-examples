import { t, type UnwrapSchema } from 'elysia'

export const ImagesModel = {
  getImagesByFilenameParams: t.Object({ filename: t.String() }),
  putImagesByFilenameParams: t.Object({ filename: t.String() }),
  deleteImagesByFilenameParams: t.Object({ filename: t.String() }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
