import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2Handler = new Hono()
  .post('/v2/providers/addon-matomo/resources', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/providers/addon-matomo/resources/:matomoId',
    sValidator('param', z.object({ matomoId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
