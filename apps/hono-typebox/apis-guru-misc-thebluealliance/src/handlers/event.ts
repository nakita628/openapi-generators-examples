import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventHandler = new Hono()
  .get(
    '/event/:event_key',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/alliances',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/awards',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/district_points',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/insights',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches/keys',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches/simple',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/matches/timeseries',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/oprs',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/predictions',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/rankings',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/simple',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams/keys',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams/simple',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_key/teams/statuses',
    tbValidator('param', Type.Object({ event_key: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
