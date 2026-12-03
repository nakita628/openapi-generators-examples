import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  tbValidator('param', Type.Object({ id4n: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
