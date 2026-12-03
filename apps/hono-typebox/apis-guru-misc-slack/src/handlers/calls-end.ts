import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const callsEndHandler = new Hono().post(
  '/calls.end',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      duration: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      id: Type.String({
        description:
          '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
