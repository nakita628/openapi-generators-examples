import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mapsHandler = new Hono()
  .get(
    '/maps/chr/:chromosome/:mapKey',
    sValidator(
      'param',
      z.object({
        chromosome: z.string(),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maps/chr/:mapKey',
    sValidator(
      'param',
      z.object({
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maps/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
