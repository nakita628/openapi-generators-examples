import { t, type UnwrapSchema } from 'elysia'

export const ResizeimageModel = {
  ResizeImageBody: t.Form({
    algorithm: t.UnionEnum(
      [
        'Bicubic (default)',
        'Bilinear',
        'Cubic (Box)',
        'Cubic (Catmull-Rom)',
        'Cubic (Hermite)',
        'Cubic (Spline)',
        'Nearest Neighbor',
        'Sinc (Lanczos2)',
        'Sinc (Lanczos3)',
        'Sinc (Lanczos5)',
        'Sinc (Lanczos8)',
        'Robidoux',
        'Robidoux Sharp',
      ],
      { description: 'Optimize output quality of the target image', default: 'Bicubic (default)' },
    ),
    file: t.File({ description: 'Source image file' }),
    height: t.Optional(t.Numeric({ description: 'Image height (pixels or percent)' })),
    units: t.UnionEnum(['Pixels', 'Percent'], {
      description: 'Image adjustment units',
      default: 'Pixels',
    }),
    width: t.Optional(t.Numeric({ description: 'Image width (pixels or percent)' })),
  }),
} as const

export type ResizeimageModel = {
  [k in keyof typeof ResizeimageModel]: UnwrapSchema<(typeof ResizeimageModel)[k]>
}
