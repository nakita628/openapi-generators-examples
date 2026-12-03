import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validateHandler = new Hono()
  .get('/validate', sValidator('query', type({ url: 'string.url' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/validate',
    sValidator(
      'form',
      type({
        'filename?': type('string').describe('The file to upload and validate'),
        'source?': type('string').describe('The text of an OpenAPI 3.0.x definition to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
