import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const nestedTestHandler = new Hono().put(
  '/nestedTest',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator(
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
