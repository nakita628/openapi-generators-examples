import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uploadHandler = new Hono().post(
  '/upload/tls/:certificate',
  sValidator('param', type({ certificate: "'ca' | 'cert' | 'key'" })),
  sValidator(
    'form',
    type({
      folder: type('string').describe(
        'Folder where the TLS file will be stored. Will be created if not existing',
      ),
      file: type('File').describe('The file to upload'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
