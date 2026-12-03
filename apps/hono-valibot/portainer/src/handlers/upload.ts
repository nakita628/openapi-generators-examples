import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const uploadHandler = new Hono().post(
  '/upload/tls/:certificate',
  sValidator('param', v.object({ certificate: v.picklist(['ca', 'cert', 'key']) })),
  sValidator(
    'form',
    v.object({
      folder: v.pipe(
        v.string(),
        v.description('Folder where the TLS file will be stored. Will be created if not existing'),
      ),
      file: v.pipe(v.file(), v.description('The file to upload')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
