import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AuthenticationTokenSchema, CustomerJWTSchema, ResourceIdSchema } from '../components'

export const authenticationTokensHandler = new Hono()
  .get(
    '/authentication-tokens',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication-tokens',
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', AuthenticationTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication-tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authentication-tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication-tokens/:token/exchange',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', CustomerJWTSchema),
    (c) => { throw new Error('Not implemented') },
  )
