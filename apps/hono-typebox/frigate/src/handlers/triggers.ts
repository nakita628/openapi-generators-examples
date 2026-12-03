import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  tbValidator('param', Type.Object({ camera_name: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
