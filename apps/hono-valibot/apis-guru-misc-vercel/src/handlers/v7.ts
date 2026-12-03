import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v7Handler = new Hono()
  .put(
    '/v7/certs',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        ca: v.pipe(v.string(), v.description('The certificate authority')),
        cert: v.pipe(v.string(), v.description('The certificate')),
        key: v.pipe(v.string(), v.description('The certificate key')),
        skipValidation: v.optional(
          v.pipe(v.boolean(), v.description('Skip validation of the certificate')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v7/certs',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          cns: v.pipe(
            v.array(v.string()),
            v.description('The common names the cert should be issued for'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/certs/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The cert id')) })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The cert id to remove')) }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
