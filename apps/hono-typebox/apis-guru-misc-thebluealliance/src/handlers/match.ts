import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const matchHandler = new Hono()
  .get(
    '/match/:match_key',
    tbValidator('param', Type.Object({ match_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/simple',
    tbValidator('param', Type.Object({ match_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/timeseries',
    tbValidator('param', Type.Object({ match_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/zebra_motionworks',
    tbValidator('param', Type.Object({ match_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
