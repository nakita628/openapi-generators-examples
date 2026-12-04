import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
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
          confidential_data: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          confidential_data: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          disconnect: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        }),
      ),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:username', sValidator('param', v.object({ username: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:username/2fa/disable',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:username/forgot-password',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:username/reset-password',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', v.partial(v.object({ code: v.string(), password: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
