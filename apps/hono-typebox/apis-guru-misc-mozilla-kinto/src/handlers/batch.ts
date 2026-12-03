import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const batchHandler = new Hono().post(
  '/batch',
  tbValidator(
    'json',
    Type.Object({
      defaults: Type.Optional(
        Type.Object({
          body: Type.Optional(Type.Record(Type.String(), Type.Any())),
          headers: Type.Optional(Type.Record(Type.String(), Type.Any())),
          method: Type.Optional(
            Type.Union([
              Type.Literal('GET'),
              Type.Literal('HEAD'),
              Type.Literal('DELETE'),
              Type.Literal('TRACE'),
              Type.Literal('POST'),
              Type.Literal('PUT'),
              Type.Literal('PATCH'),
            ]),
          ),
          path: Type.Optional(Type.String({ pattern: '^/' })),
        }),
      ),
      requests: Type.Array(
        Type.Object({
          body: Type.Optional(Type.Record(Type.String(), Type.Any())),
          headers: Type.Optional(Type.Record(Type.String(), Type.Any())),
          method: Type.Optional(
            Type.Union([
              Type.Literal('GET'),
              Type.Literal('HEAD'),
              Type.Literal('DELETE'),
              Type.Literal('TRACE'),
              Type.Literal('POST'),
              Type.Literal('PUT'),
              Type.Literal('PATCH'),
            ]),
          ),
          path: Type.String({ pattern: '^/' }),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
