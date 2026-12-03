import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  tbValidator('query', Type.Object({ license: Type.String(), email: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
