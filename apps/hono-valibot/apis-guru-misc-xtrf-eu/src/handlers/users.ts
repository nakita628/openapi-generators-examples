import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CustomFieldDTOSchema, CustomFieldsDTOSchema, UserDTOSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/me/timeZone', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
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
  .put(
    '/users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UserDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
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
  .put(
    '/users/:userId/customFields',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields/:customFieldKey',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/customFields/:customFieldKey',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
      }),
    ),
    sValidator('json', CustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/password',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          newPassword: v.pipe(v.string(), v.description('new password')),
          oldPassword: v.pipe(v.string(), v.description('old password')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
