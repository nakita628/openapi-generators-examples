import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const anythingHandler = new Hono()
  .post('/anything/image-png', (c) => { throw new Error('Not implemented') })
  .put(
    '/anything/multipart-formdata',
    sValidator(
      'form',
      v.partial(
        v.object({
          filename: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/multipart-formdata',
    sValidator(
      'form',
      v.partial(
        v.object({
          orderId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          documentFile: v.file(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
