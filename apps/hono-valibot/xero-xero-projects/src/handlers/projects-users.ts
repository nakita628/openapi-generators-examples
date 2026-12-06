import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const projectsUsersHandler = new Hono().get(
  '/ProjectsUsers',
  sValidator(
    'query',
    v.object({
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', examples: [1] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ examples: [1], default: 1 }),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500, examples: [100] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          '50',
        ),
        v.metadata({ examples: [100], default: 50 }),
      ),
    }),
  ),
  sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
