import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  sValidator(
    'form',
    v.object({
      file: v.pipe(v.file(), v.description('Source image file')),
      format: v.pipe(
        v.optional(v.picklist(['PNG', 'JPG', 'GIF', 'BMP', 'TIF']), 'PNG'),
        v.description('Output file format'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
