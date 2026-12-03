import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VerifiedSenderRequestSchemaSchema } from '../components'

export const verifiedSendersHandler = new Hono()
  .get(
    '/verified_senders',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          lastSeenID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verified_senders', sValidator('json', VerifiedSenderRequestSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/verified_senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/verified_senders/resend/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/verified_senders/steps_completed', (c) => { throw new Error('Not implemented') })
  .get(
    '/verified_senders/verify/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/verified_senders/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/verified_senders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', VerifiedSenderRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
