import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PacerCredentialRequestSchema } from '../components'

export const pacerCredentialHandler = new Hono()
  .get(
    '/pacerCredential',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/pacerCredential', sValidator('json', PacerCredentialRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pacerCredential/:pacerUserId',
    sValidator('param', z.object({ pacerUserId: z.string().min(6).max(40) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pacerCredential/:pacerUserId',
    sValidator('param', z.object({ pacerUserId: z.string().min(6).max(40) })),
    (c) => { throw new Error('Not implemented') },
  )
