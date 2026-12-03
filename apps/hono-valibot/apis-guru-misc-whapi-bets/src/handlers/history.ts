import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const historyHandler = new Hono().get(
  '/history',
  sValidator(
    'query',
    v.object({
      dateFrom: v.pipe(
        v.string(),
        v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
      ),
      dateTo: v.pipe(
        v.string(),
        v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      sort: v.optional(v.string(), 'transDateTime,asc'),
      settled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  sValidator(
    'header',
    v.object({
      apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
