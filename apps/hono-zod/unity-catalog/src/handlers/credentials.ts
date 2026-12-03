import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateCredentialRequestSchema,
  UpdateCredentialRequestSchema,
  CredentialPurposeSchema,
} from '../components'

export const credentialsHandler = new Hono()
  .get(
    '/credentials',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        purpose: CredentialPurposeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credentials', sValidator('json', CreateCredentialRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/credentials/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/credentials/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credentials/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
