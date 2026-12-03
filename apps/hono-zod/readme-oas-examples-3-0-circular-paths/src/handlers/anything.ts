import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OffsetSchema, SalesLineSchema } from '../components'

export const anythingHandler = new Hono()
  .get('/anything', (c) => { throw new Error('Not implemented') })
  .put(
    '/anything',
    sValidator(
      'header',
      z.object({
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                stock: z
                  .object({
                    test_param: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(SalesLineSchema),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything',
    sValidator('json', z.object({ circular: OffsetSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
