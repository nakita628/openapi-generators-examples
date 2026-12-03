import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const namesHandler = new Hono()
  .get(
    '/names/audit_candidates/',
    sValidator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/audit_committees/',
    sValidator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/candidates/',
    sValidator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/committees/',
    sValidator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        q: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
