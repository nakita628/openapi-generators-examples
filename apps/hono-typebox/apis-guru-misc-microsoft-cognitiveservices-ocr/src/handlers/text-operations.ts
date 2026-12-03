import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const textOperationsHandler = new Hono().get(
  '/textOperations/:operationId',
  tbValidator('param', Type.Object({ operationId: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
