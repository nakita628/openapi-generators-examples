import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    sValidator('param', v.object({ aircraftCode: v.optional(v.string(), '33P') })),
    sValidator(
      'query',
      v.object({ limit: v.optional(v.string(), '20'), offset: v.optional(v.string(), '0') }),
    ),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    sValidator('param', v.object({ airlineCode: v.optional(v.string(), 'LH') })),
    sValidator(
      'query',
      v.object({ limit: v.optional(v.string(), '20'), offset: v.optional(v.string(), '0') }),
    ),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/nearest/:latitude,:longitude',
    sValidator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/:airportCode',
    sValidator('param', v.object({ airportCode: v.optional(v.string(), 'TXL') })),
    sValidator(
      'query',
      v.object({
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
        LHoperated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/cities/:cityCode',
    sValidator('param', v.object({ cityCode: v.optional(v.string(), 'BER') })),
    sValidator(
      'query',
      v.object({
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    ),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/countries/:countryCode',
    sValidator('param', v.object({ countryCode: v.optional(v.string(), 'DK') })),
    sValidator(
      'query',
      v.object({
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    ),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
