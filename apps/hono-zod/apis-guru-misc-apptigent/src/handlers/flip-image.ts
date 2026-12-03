import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  sValidator(
    'form',
    z.object({
      file: z.file().meta({ description: 'Source image file' }),
      orientation: z
        .enum(['Horizontal', 'Vertical'])
        .default('Horizontal')
        .meta({ description: 'Horizontal or Vertical' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
