import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get('/v1/brands/:pid', tbValidator('param', Type.Object({ pid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/brands/:pid/franchises/',
    tbValidator('param', Type.Object({ pid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/episodes/:pid', tbValidator('param', Type.Object({ pid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/episodes/:pid/ancestors/',
    tbValidator('param', Type.Object({ pid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/formats/',
    tbValidator('param', Type.Object({ pid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/genre_groups/',
    tbValidator('param', Type.Object({ pid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/images/:pid', tbValidator('param', Type.Object({ pid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/master_brands/:mbid',
    tbValidator('param', Type.Object({ mbid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/promotions/:pid', tbValidator('param', Type.Object({ pid: Type.String() })), (c) => { throw new Error('Not implemented') })
