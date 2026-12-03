import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const districtHandler = new Hono()
  .get(
    '/district/:district_key/events',
    tbValidator('param', Type.Object({ district_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/keys',
    tbValidator('param', Type.Object({ district_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/simple',
    tbValidator('param', Type.Object({ district_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/rankings',
    tbValidator('param', Type.Object({ district_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams',
    tbValidator('param', Type.Object({ district_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/keys',
    tbValidator('param', Type.Object({ district_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/simple',
    tbValidator('param', Type.Object({ district_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
