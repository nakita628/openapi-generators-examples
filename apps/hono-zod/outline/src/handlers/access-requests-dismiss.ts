import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accessRequestsDismissHandler = new Hono().post(
  '/accessRequests.dismiss',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the access request.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
