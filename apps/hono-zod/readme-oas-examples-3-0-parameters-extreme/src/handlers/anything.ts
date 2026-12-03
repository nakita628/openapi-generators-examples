import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything/all-param-types/:id/:id2',
  sValidator(
    'param',
    z.object({ id: z.coerce.bigint().pipe(z.int64()), id2: z.coerce.bigint().pipe(z.int64()) }),
  ),
  sValidator(
    'query',
    z.object({ queryParam: z.string().exactOptional(), queryParam2: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-header-value': z.string().exactOptional(),
      'x-header-data': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'cookie',
    z.object({
      cookieString: z.string().exactOptional(),
      cookieInt: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  sValidator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
