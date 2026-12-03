import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const anythingHandler = new Hono()
  .post('/anything/image-png', (c) => { throw new Error('Not implemented') })
  .put(
    '/anything/multipart-formdata',
    sValidator(
      'form',
      z.object({
        filename: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/multipart-formdata',
    sValidator(
      'form',
      z.object({
        orderId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        documentFile: z.file().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
