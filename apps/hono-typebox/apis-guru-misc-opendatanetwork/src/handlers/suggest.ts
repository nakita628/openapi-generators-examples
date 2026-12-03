import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  tbValidator(
    'param',
    Type.Object({
      type: Type.Union([
        Type.Literal('entity'),
        Type.Literal('category'),
        Type.Literal('publisher'),
        Type.Literal('dataset'),
        Type.Literal('question'),
      ]),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      query: Type.String(),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({
              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              default: '5',
            }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      variable_id: Type.Optional(Type.String()),
      app_token: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
