import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const enterprisesHandler = new Hono().get(
  '/enterprises/:enterprise_id/device_pinners',
  sValidator('param', z.object({ enterprise_id: z.string() })),
  sValidator(
    'query',
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
