import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  tbValidator('param', Type.Object({ file_token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
