import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const uploadsHandler = new Hono().post(
  '/uploads/',
  tbValidator(
    'form',
    Type.Object({
      file: Type.String({
        description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
