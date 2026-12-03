import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v7Handler = new Hono()
  .put(
    '/v7/certs',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        ca: z.string().meta({ description: 'The certificate authority' }),
        cert: z.string().meta({ description: 'The certificate' }),
        key: z.string().meta({ description: 'The certificate key' }),
        skipValidation: z
          .boolean()
          .meta({ description: 'Skip validation of the certificate' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v7/certs',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        cns: z
          .array(z.string())
          .meta({ description: 'The common names the cert should be issued for' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/certs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The cert id' }) })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The cert id to remove' }) }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
