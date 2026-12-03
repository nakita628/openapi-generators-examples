import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeySchemaSchema } from '../components'

export const keysHandler = new Hono()
  .get('/keys', (c) => { throw new Error('Not implemented') })
  .post('/keys', sValidator('json', ApiKeySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:keyId',
    sValidator(
      'param',
      v.object({
        keyId: v.pipe(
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
  .delete(
    '/keys/:keyId',
    sValidator(
      'param',
      v.object({
        keyId: v.pipe(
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
