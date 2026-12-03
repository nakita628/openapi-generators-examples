import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const statsHandler = new Hono().get(
  '/stats',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(
        Type.Union([
          Type.Literal('json'),
          Type.Literal('jsonp'),
          Type.Literal('msgpack'),
          Type.Literal('html'),
        ]),
      ),
      start: Type.Optional(Type.String()),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      end: Type.Optional(Type.String({ default: 'now' })),
      direction: Type.Optional(
        Type.Union([Type.Literal('forwards'), Type.Literal('backwards')], { default: 'backwards' }),
      ),
      unit: Type.Optional(
        Type.Union(
          [
            Type.Literal('minute'),
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('month'),
          ],
          { default: 'minute' },
        ),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
