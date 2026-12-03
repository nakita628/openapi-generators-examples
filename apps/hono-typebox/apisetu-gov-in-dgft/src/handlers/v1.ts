import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  tbValidator('param', Type.Object({ iec: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
