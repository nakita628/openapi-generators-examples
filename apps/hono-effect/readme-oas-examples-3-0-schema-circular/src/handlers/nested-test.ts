import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const nestedTestHandler = new Hono().put(
  '/nestedTest',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        foo: Schema.optionalKey(Schema.String),
        arr: Schema.optionalKey(
          Schema.Array(
            Schema.Array(
              Schema.Array(
                Schema.Array(
                  Schema.Array(
                    Schema.Array(Schema.Array(Schema.Array(Schema.Array(Schema.String)))),
                  ),
                ),
              ),
            ),
          ),
        ),
        obj: Schema.optionalKey(
          Schema.Struct({
            ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
              Schema.optionalKey(
                Schema.Struct({
                  fooa: Schema.optionalKey(
                    Schema.Struct({
                      'foob:': Schema.optionalKey(
                        Schema.Struct({ fooc: Schema.optionalKey(Schema.String) }),
                      ),
                    }),
                  ),
                }),
              ),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
