import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  sValidator(
    'form',
    z.object({
      degrees: z.string().meta({ description: 'Number of degrees' }),
      file: z.file().meta({ description: 'Source image file' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
