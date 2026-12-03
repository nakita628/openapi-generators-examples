import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const catalogueHandler = new Hono()
  .get('/catalogue', (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogue/:catalogueId',
    sValidator('param', v.object({ catalogueId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset',
    sValidator('param', v.object({ catalogueId: v.string() })),
    sValidator(
      'query',
      v.object({
        title: v.optional(v.string()),
        start: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        end: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        updatedAfter: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        aliases: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset/:assetId',
    sValidator('param', v.object({ catalogueId: v.string(), assetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
