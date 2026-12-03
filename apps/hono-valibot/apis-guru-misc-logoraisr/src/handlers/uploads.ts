import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const uploadsHandler = new Hono().post(
  '/uploads/',
  sValidator(
    'form',
    v.object({
      file: v.pipe(
        v.file(),
        v.description('File which should be uploaded. Supported file types are: JPEG and PNG'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
