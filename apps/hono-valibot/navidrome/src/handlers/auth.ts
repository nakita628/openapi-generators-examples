import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CredentialsRequestSchema, PasswordChangeRequestSchema } from '../components'

export const authHandler = new Hono()
  .get(
    '/auth/grants',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/grants/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/login', sValidator('json', CredentialsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/setup', sValidator('json', CredentialsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/password', sValidator('json', PasswordChangeRequestSchema), (c) => { throw new Error('Not implemented') })
