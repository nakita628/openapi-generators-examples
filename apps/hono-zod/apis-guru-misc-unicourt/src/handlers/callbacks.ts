import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callbacksHandler = new Hono().get(
  '/callbacks',
  sValidator(
    'query',
    z.object({
      date: z.iso.datetime({ offset: true }).length(25).exactOptional(),
      status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
