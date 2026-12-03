import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  tbValidator('param', Type.Object({ 'resource-type': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
