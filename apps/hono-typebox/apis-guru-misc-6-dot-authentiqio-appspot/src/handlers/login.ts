import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const loginHandler = new Hono().post(
  '/login',
  tbValidator('query', Type.Object({ callback: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
