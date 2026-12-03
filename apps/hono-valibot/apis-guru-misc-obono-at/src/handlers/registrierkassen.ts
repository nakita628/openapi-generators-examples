import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AbschlussbelegdatenSchema, BelegdatenSchema } from '../components'

export const registrierkassenHandler = new Hono()
  .get(
    '/registrierkassen/:registrierkasseUuid',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrierkassen/:registrierkasseUuid/abschluss',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator('json', AbschlussbelegdatenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator(
      'query',
      v.object({
        format: v.optional(v.picklist(['export', 'beleg', 'uuidlist']), 'export'),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
        gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    sValidator('param', v.object({ registrierkasseUuid: v.string(), belegUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    sValidator('param', v.object({ registrierkasseUuid: v.string(), belegUuid: v.string() })),
    sValidator('json', BelegdatenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/dep',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/monatsbelege',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          month: v.pipe(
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
