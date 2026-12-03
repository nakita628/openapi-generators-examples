import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  tbValidator(
    'form',
    Type.Object({
      file: Type.String({ description: 'Source image file' }),
      format: Type.Optional(
        Type.Union(
          [
            Type.Literal('PNG'),
            Type.Literal('JPG'),
            Type.Literal('GIF'),
            Type.Literal('BMP'),
            Type.Literal('TIF'),
          ],
          { description: 'Output file format', default: 'PNG' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
