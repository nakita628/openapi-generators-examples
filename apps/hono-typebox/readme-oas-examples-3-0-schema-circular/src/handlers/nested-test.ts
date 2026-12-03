import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const nestedTestHandler = new Hono().put(
  '/nestedTest',
  tbValidator(
    'json',
    Type.Object({
      foo: Type.Optional(Type.String()),
      arr: Type.Optional(
        Type.Array(
          Type.Array(
            Type.Array(
              Type.Array(Type.Array(Type.Array(Type.Array(Type.Array(Type.Array(Type.String())))))),
            ),
          ),
        ),
      ),
      obj: Type.Optional(
        Type.Object({
          ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
            Type.Optional(
              Type.Object({
                fooa: Type.Optional(
                  Type.Object({
                    'foob:': Type.Optional(Type.Object({ fooc: Type.Optional(Type.String()) })),
                  }),
                ),
              }),
            ),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
