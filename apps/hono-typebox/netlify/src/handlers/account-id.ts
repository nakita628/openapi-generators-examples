import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  tbValidator('param', Type.Object({ account_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
