import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validateHandler = new Hono()
  .get('/validate', sValidator('query', v.object({ url: v.pipe(v.string(), v.url()) })), (c) => { throw new Error('Not implemented') })
  .post(
    '/validate',
    sValidator(
      'form',
      v.partial(
        v.object({
          filename: v.pipe(v.string(), v.description('The file to upload and validate')),
          source: v.pipe(
            v.string(),
            v.description('The text of an OpenAPI 3.0.x definition to validate'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
