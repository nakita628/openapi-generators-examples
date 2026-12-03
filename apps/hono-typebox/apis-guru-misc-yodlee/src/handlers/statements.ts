import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statementsHandler = new Hono().get(
  '/statements',
  tbValidator(
    'query',
    Type.Object({
      accountId: Type.Optional(Type.String()),
      container: Type.Optional(Type.String()),
      fromDate: Type.Optional(Type.String()),
      isLatest: Type.Optional(Type.String()),
      status: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
