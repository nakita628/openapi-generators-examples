import { t, type UnwrapSchema } from 'elysia'

export const RotateimageModel = {
  RotateImageBody: t.Form({
    degrees: t.String({ description: 'Number of degrees' }),
    file: t.File({ description: 'Source image file' }),
  }),
} as const

export type RotateimageModel = {
  [k in keyof typeof RotateimageModel]: UnwrapSchema<(typeof RotateimageModel)[k]>
}
