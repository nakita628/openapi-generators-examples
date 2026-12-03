import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  sValidator(
    'form',
    v.object({
      file: v.pipe(v.file(), v.description('Source image file')),
      orientation: v.pipe(
        v.optional(v.picklist(['Horizontal', 'Vertical']), 'Horizontal'),
        v.description('Horizontal or Vertical'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
