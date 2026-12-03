import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uploadsHandler = new Hono().post(
  '/uploads/',
  sValidator(
    'form',
    type({
      file: type('File').describe(
        'File which should be uploaded. Supported file types are: JPEG and PNG',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
