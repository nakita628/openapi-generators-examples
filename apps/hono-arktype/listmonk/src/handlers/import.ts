import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const importHandler = new Hono()
  .get('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .post(
    '/import/subscribers',
    sValidator(
      'form',
      type({
        'params?': type('string').describe(
          'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
        ),
        'file?': type('File').describe('File for upload.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .get('/import/subscribers/logs', (c) => { throw new Error('Not implemented') })
