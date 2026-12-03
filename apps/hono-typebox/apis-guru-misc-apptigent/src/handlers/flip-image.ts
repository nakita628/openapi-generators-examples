import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  tbValidator(
    'form',
    Type.Object({
      file: Type.String({ description: 'Source image file' }),
      orientation: Type.Optional(
        Type.Union([Type.Literal('Horizontal'), Type.Literal('Vertical')], {
          description: 'Horizontal or Vertical',
          default: 'Horizontal',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
