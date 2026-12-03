import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NotificationSeveritySchema } from '../components'

export const topicsHandler = new Hono().get(
  '/topics',
  tbValidator(
    'query',
    Type.Object({
      search: Type.Optional(Type.String()),
      read: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      saved: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      createdAfter: Type.Optional(Type.String()),
      minimumSeverity: Type.Optional(NotificationSeveritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
