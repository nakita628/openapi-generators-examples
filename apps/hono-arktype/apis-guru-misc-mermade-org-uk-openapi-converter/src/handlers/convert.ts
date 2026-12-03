import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const convertHandler = new Hono()
  .get('/convert', sValidator('query', type({ url: 'string.url' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/convert',
    sValidator(
      'form',
      type({
        'filename?': type('string').describe('The file to upload and convert'),
        'source?': type('string').describe('The text of a Swagger 2.0 definition to convert'),
        'validate?': "'on'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
