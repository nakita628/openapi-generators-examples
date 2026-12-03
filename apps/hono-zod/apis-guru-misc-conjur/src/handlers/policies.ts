import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema, ResourceIDSchema } from '../components'

export const policiesHandler = new Hono()
  .put(
    '/policies/:account/policy/:identifier',
    sValidator('param', z.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/:account/policy/:identifier',
    sValidator('param', z.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:account/policy/:identifier',
    sValidator('param', z.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
