import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  tbValidator('param', Type.Object({ ticketnumber: Type.String() })),
  tbValidator('query', Type.Object({ emailAddress: Type.String() })),
  tbValidator('header', Type.Object({ accept: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
