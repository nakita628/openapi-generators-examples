import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  tbValidator('param', Type.Object({ key: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
