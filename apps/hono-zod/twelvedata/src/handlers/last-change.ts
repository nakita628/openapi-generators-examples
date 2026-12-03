import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EndpointEnumSchema } from '../components'

export const lastChangeHandler = new Hono().get(
  '/last_change/:endpoint',
  sValidator('param', z.object({ endpoint: EndpointEnumSchema })),
  sValidator(
    'query',
    z.object({
      start_date: z.string().exactOptional(),
      symbol: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
