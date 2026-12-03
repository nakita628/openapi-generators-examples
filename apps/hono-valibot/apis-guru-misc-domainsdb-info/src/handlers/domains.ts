import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const domainsHandler = new Hono()
  .get(
    '/domains/search',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        zone: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id',
    sValidator('param', v.object({ zone_id: v.string() })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/download',
    sValidator('param', v.object({ zone_id: v.string() })),
    sValidator('query', v.partial(v.object({ api_key: v.string(), date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/search',
    sValidator('param', v.object({ zone_id: v.string() })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added/download',
    sValidator('query', v.partial(v.object({ api_key: v.string(), date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted/download',
    sValidator('query', v.partial(v.object({ api_key: v.string(), date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/list',
    sValidator('query', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
