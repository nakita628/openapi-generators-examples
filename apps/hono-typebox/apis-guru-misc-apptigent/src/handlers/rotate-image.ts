import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  tbValidator(
    'form',
    Type.Object({
      degrees: Type.String({ description: 'Number of degrees' }),
      file: Type.String({ description: 'Source image file' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
