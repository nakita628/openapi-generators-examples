import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesHandler = new Hono().put(
  '/files/:filename',
  tbValidator('param', Type.Object({ filename: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
