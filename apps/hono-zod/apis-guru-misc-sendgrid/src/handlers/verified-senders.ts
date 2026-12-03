import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VerifiedSenderRequestSchemaSchema } from '../components'

export const verifiedSendersHandler = new Hono()
  .get(
    '/verified_senders',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        lastSeenID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verified_senders', sValidator('json', VerifiedSenderRequestSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/verified_senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/verified_senders/resend/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/verified_senders/steps_completed', (c) => { throw new Error('Not implemented') })
  .get(
    '/verified_senders/verify/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/verified_senders/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/verified_senders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', VerifiedSenderRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
