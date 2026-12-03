import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v2Handler = new Hono()
  .post('/v2/providers/addon-matomo/resources', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/providers/addon-matomo/resources/:matomoId',
    tbValidator('param', Type.Object({ matomoId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
