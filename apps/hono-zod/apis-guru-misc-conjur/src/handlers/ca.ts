import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  sValidator(
    'param',
    z.object({
      account: AccountNameSchema,
      service_id: z
        .string()
        .min(1)
        .meta({ examples: ['ca-service'] }),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
      accept: z
        .string()
        .min(1)
        .meta({ examples: ['application/x-pem-file'] })
        .exactOptional(),
    }),
  ),
  sValidator('form', z.object({ csr: z.string(), ttl: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
