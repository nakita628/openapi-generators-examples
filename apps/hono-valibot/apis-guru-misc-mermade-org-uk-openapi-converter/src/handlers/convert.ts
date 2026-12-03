import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const convertHandler = new Hono()
  .get('/convert', sValidator('query', v.object({ url: v.pipe(v.string(), v.url()) })), (c) => { throw new Error('Not implemented') })
  .post(
    '/convert',
    sValidator(
      'form',
      v.partial(
        v.object({
          filename: v.pipe(v.string(), v.description('The file to upload and convert')),
          source: v.pipe(
            v.string(),
            v.description('The text of a Swagger 2.0 definition to convert'),
          ),
          validate: v.literal('on'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
