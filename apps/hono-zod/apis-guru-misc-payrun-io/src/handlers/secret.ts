import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const secretHandler = new Hono()
  .get(
    '/Secret/:SecretId',
    sValidator('param', z.object({ SecretId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Secret/:SecretId',
    sValidator('param', z.object({ SecretId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Secret/:SecretId',
    sValidator('param', z.object({ SecretId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
