import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const uploadHandler = new Hono().post(
  '/upload/tls/:certificate',
  tbValidator(
    'param',
    Type.Object({
      certificate: Type.Union([Type.Literal('ca'), Type.Literal('cert'), Type.Literal('key')]),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      folder: Type.String({
        description: 'Folder where the TLS file will be stored. Will be created if not existing',
      }),
      file: Type.String({ description: 'The file to upload' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
