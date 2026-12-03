import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const mosaikHandler = new Hono()
  .get('/mosaik/babelfee/', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/babelfee/newoffer', (c) => { throw new Error('Not implemented') })
  .post(
    '/mosaik/babelfee/newoffer/doit',
    tbValidator('json', Type.Record(Type.String(), Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    tbValidator('json', Type.Record(Type.String(), Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/babelfee/notificationcheck', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/boxconsolidation/', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/boxconsolidation/consolidate/:p2pkaddress',
    tbValidator('param', Type.Object({ p2pkaddress: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/tokenburn', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/tokenburn/get/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/tokenburn/prepare',
    tbValidator('json', Type.Record(Type.String(), Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
