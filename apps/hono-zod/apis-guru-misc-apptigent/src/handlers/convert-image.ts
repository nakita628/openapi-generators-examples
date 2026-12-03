import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  sValidator(
    'form',
    z.object({
      file: z.file().meta({ description: 'Source image file' }),
      format: z
        .enum(['PNG', 'JPG', 'GIF', 'BMP', 'TIF'])
        .default('PNG')
        .meta({ description: 'Output file format' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
