import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const tunnelauthHandler = new Hono()
  .get(
    '/tunnelauth',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        cluster: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        port: Type.Optional(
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
        pb: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tunnelauth',
    tbValidator(
      'query',
      Type.Object({
        op: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
        cluster: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        port: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
