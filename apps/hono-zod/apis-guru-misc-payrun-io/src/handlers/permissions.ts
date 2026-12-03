import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const permissionsHandler = new Hono()
  .get(
    '/Permissions',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Permissions',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permissions/Tag/:TagId',
    sValidator('param', z.object({ TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permissions/Tags',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
