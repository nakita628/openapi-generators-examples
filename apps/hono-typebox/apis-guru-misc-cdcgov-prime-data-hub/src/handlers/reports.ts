import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const reportsHandler = new Hono().post(
  '/reports',
  tbValidator(
    'query',
    Type.Object({
      client: Type.String(),
      option: Type.Optional(
        Type.Union([
          Type.Literal('ValidatePayload'),
          Type.Literal('CheckConnections'),
          Type.Literal('SendImmediately'),
          Type.Literal('SkipSend'),
          Type.Literal('SkipInvalidItems'),
        ]),
      ),
      default: Type.Optional(Type.Array(Type.String())),
      routeTo: Type.Optional(Type.Array(Type.String())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
