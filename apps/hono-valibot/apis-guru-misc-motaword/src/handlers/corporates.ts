import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserGroupSchema } from '../components'

export const corporatesHandler = new Hono()
  .get('/corporates/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporates/:corporateId',
    sValidator(
      'param',
      v.object({
        corporateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/permissions',
    sValidator(
      'param',
      v.object({
        corporateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/user-groups',
    sValidator(
      'param',
      v.object({
        corporateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporates/:corporateId/user-groups',
    sValidator(
      'param',
      v.object({
        corporateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UserGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/users',
    sValidator(
      'param',
      v.object({
        corporateId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
