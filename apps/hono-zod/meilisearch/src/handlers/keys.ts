import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateApiKeySchema, PatchApiKeySchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys', sValidator('json', CreateApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/keys/:uidOrKey', sValidator('param', z.object({ uidOrKey: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/keys/:uidOrKey', sValidator('param', z.object({ uidOrKey: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/keys/:uidOrKey',
    sValidator('param', z.object({ uidOrKey: z.string() })),
    sValidator('json', PatchApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
