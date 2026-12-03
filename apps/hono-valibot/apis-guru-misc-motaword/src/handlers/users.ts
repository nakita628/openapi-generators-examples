import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
        user_type: v.optional(v.picklist(['vendor', 'all']), 'all'),
        search: v.optional(v.string()),
        email: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          notify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/available-vendors',
    sValidator(
      'query',
      v.partial(
        v.object({
          'with[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('user')),
          ),
        }),
      ),
    ),
    sValidator('json', AvailableVendorsFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/filter',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          order_by: v.string(),
          order: v.string(),
        }),
      ),
    ),
    sValidator('json', FilterVendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/send-password-reminder', sValidator('json', EmailSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/tags', (c) => { throw new Error('Not implemented') })
