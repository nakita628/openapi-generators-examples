import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AvailableVendorsFilterSchema,
  EmailSchema,
  FilterVendorRequestSchema,
  UserSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        user_type: z.enum(['vendor', 'all']).default('all').exactOptional(),
        search: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('query', z.object({ notify: z.stringbool().exactOptional() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/available-vendors',
    sValidator(
      'query',
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('user')),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', AvailableVendorsFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/filter',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    sValidator('json', FilterVendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/send-password-reminder', sValidator('json', EmailSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/tags', (c) => { throw new Error('Not implemented') })
