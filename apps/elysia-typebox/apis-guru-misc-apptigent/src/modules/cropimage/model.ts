import { t, type UnwrapSchema } from 'elysia'

export const CropimageModel = {
  CropImageBody: t.Form({
    Height: t.Numeric({ description: 'Height (Y-axis down, negative to reverse)' }),
    Width: t.Numeric({ description: 'Width (X-axis right, negative to reverse)' }),
    file: t.File({ description: 'Source image file' }),
    position: t.UnionEnum(
      [
        'TopLeft',
        'TopCenter',
        'TopRight',
        'MiddleLeft',
        'MiddleCenter',
        'MiddleRight',
        'BottomLeft',
        'BottomCenter',
        'BottomRight',
      ],
      {
        description: 'Crop start position (use negative values to reverse crop area)',
        default: 'TopLeft',
      },
    ),
  }),
} as const

export type CropimageModel = {
  [k in keyof typeof CropimageModel]: UnwrapSchema<(typeof CropimageModel)[k]>
}
