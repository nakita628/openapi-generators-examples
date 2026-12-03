import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const namesHandler = new Hono()
  .get(
    '/names/audit_candidates/',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        q: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/audit_committees/',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        q: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/candidates/',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        q: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/committees/',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        q: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
