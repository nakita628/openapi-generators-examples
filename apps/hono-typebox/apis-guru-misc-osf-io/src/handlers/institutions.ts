import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const institutionsHandler = new Hono()
  .get('/institutions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/institutions/:institution_id/',
    tbValidator('param', Type.Object({ institution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/nodes/',
    tbValidator('param', Type.Object({ institution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/registrations/',
    tbValidator('param', Type.Object({ institution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/users/',
    tbValidator('param', Type.Object({ institution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
