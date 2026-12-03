import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2beta1Handler = new Hono().get(
  '/v2beta1/events/activities',
  sValidator(
    'query',
    z.object({
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      since_id: z.ulid().exactOptional(),
      until_id: z.ulid().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
