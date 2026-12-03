import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const domainHandler = new Hono().get(
  '/domain/:domainname',
  tbValidator('param', Type.Object({ domainname: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
