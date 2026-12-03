import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema, RoleTypeSchema } from '../components'

export const authnHandler = new Hono()
  .put(
    '/authn/:account/api_key',
    sValidator('param', z.object({ account: AccountNameSchema })),
    sValidator('query', z.object({ role: RoleTypeSchema.exactOptional() })),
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
  .get(
    '/authn/:account/login',
    sValidator('param', z.object({ account: AccountNameSchema })),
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
  .put(
    '/authn/:account/password',
    sValidator('param', z.object({ account: AccountNameSchema })),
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
    '/authn/:account/:login/authenticate',
    sValidator(
      'param',
      z.object({
        account: AccountNameSchema,
        login: z
          .string()
          .min(1)
          .meta({ examples: ['admin'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
        'accept-encoding': z
          .enum(['application/json', 'base64'])
          .default('application/json')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
