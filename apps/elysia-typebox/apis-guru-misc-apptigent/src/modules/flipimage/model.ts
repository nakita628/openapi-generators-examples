import { t, type UnwrapSchema } from 'elysia'

export const FlipimageModel = {
  FlipImageBody: t.Form({
    file: t.File({ description: 'Source image file' }),
    orientation: t.UnionEnum(['Horizontal', 'Vertical'], {
      description: 'Horizontal or Vertical',
      default: 'Horizontal',
    }),
  }),
} as const

export type FlipimageModel = {
  [k in keyof typeof FlipimageModel]: UnwrapSchema<(typeof FlipimageModel)[k]>
}
