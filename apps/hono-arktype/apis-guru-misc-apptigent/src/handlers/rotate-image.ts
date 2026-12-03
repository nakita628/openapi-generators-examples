import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  sValidator(
    'form',
    type({
      degrees: type('string').describe('Number of degrees'),
      file: type('File').describe('Source image file'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
