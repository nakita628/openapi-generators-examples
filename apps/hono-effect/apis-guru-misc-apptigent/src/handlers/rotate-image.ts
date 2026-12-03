import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        degrees: Schema.String.annotate({ description: 'Number of degrees' }),
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
