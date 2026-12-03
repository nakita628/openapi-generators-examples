import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

export const publicKeysHandler = new Hono().get(
  '/public_keys/:account/:kind/:identifier',
  sValidator(
    'param',
    z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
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
