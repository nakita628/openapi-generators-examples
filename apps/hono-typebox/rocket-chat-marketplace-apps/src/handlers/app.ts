import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const appHandler = new Hono().get(
  '/app/:id/logs',
  tbValidator(
    'param',
    Type.Object({ id: Type.String({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] }) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      method: Type.Optional(Type.String({ examples: ['app:construct'] })),
      logLevel: Type.Optional(Type.String({ examples: ['1'] })),
      startDate: Type.Optional(Type.String({ examples: ['2025-05-25T06:06:45.954Z'] })),
      endDate: Type.Optional(Type.String({ examples: ['2025-05-25T06:06:45.954Z'] })),
      offset: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      count: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      sort: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
