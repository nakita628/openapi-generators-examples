import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    sValidator('param', z.object({ aircraftCode: z.string().default('33P') })),
    sValidator(
      'query',
      z.object({
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    sValidator('param', z.object({ airlineCode: z.string().default('LH') })),
    sValidator(
      'query',
      z.object({
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/nearest/:latitude,:longitude',
    sValidator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        longitude: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ lang: z.string().exactOptional() })),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/:airportCode',
    sValidator('param', z.object({ airportCode: z.string().default('TXL') })),
    sValidator(
      'query',
      z.object({
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
        LHoperated: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/cities/:cityCode',
    sValidator('param', z.object({ cityCode: z.string().default('BER') })),
    sValidator(
      'query',
      z.object({
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/countries/:countryCode',
    sValidator('param', z.object({ countryCode: z.string().default('DK') })),
    sValidator(
      'query',
      z.object({
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
