import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  sValidator(
    'form',
    v.object({
      degrees: v.pipe(v.string(), v.description('Number of degrees')),
      file: v.pipe(v.file(), v.description('Source image file')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
