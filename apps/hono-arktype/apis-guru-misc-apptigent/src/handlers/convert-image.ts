import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  sValidator(
    'form',
    type({
      file: type('File').describe('Source image file'),
      format: type("'PNG' | 'JPG' | 'GIF' | 'BMP' | 'TIF'").describe('Output file format'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
