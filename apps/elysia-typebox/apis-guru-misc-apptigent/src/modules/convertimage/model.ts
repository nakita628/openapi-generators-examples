import { t, type UnwrapSchema } from 'elysia'

export const ConvertimageModel = {
  ConvertImageBody: t.Form({
    file: t.File({ description: 'Source image file' }),
    format: t.UnionEnum(['PNG', 'JPG', 'GIF', 'BMP', 'TIF'], {
      description: 'Output file format',
      default: 'PNG',
    }),
  }),
} as const

export type ConvertimageModel = {
  [k in keyof typeof ConvertimageModel]: UnwrapSchema<(typeof ConvertimageModel)[k]>
}
