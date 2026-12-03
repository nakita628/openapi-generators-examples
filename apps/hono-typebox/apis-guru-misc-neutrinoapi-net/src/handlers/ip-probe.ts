import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  tbValidator('query', Type.Object({ ip: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
