import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const decodeHandler = new Hono()
  .get(
    '/decode/car/epi/:vin/specs',
    sValidator('param', z.object({ vin: z.string().min(10) })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/neovin/:vin/specs',
    sValidator('param', z.object({ vin: z.string().min(10) })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        include_generic: z.stringbool().default(false).exactOptional(),
        force_decode: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/:vin/specs',
    sValidator('param', z.object({ vin: z.string().min(17) })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
