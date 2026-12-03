import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tenantHandler = new Hono().get(
  '/tenant/:tenantname',
  tbValidator('param', Type.Object({ tenantname: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
