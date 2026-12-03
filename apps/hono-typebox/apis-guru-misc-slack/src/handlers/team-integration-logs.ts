import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  tbValidator(
    'query',
    Type.Object({
      token: Type.String(),
      app_id: Type.Optional(Type.String()),
      change_type: Type.Optional(Type.String()),
      count: Type.Optional(Type.String()),
      page: Type.Optional(Type.String()),
      service_id: Type.Optional(Type.String()),
      user: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
