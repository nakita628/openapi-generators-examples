import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v2Handler = new Hono()
  .post('/v2/providers/addon-matomo/resources', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/providers/addon-matomo/resources/:matomoId',
    sValidator('param', type({ matomoId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
