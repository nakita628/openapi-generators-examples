import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  tbValidator(
    'query',
    Type.Object({
      token: Type.String(),
      before: Type.Optional(Type.String()),
      count: Type.Optional(Type.String()),
      page: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
