import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  tbValidator('param', Type.Object({ betId: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      cashInValue: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      cashinBetDelayId: Type.String(),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      apiticket: Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
