import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    describeRoute({
      operationId: 'HooksGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    hooks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          created: Schema.optionalKey(Schema.String),
                          event_type: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          request_method: Schema.optionalKey(Schema.String),
                          target_url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['hooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.Literal('read') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    describeRoute({
      operationId: 'HooksPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
            },
          },
          description: 'Hook subscribed',
        },
      },
      tags: ['hooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['subscribe', 'unsubscribe']),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          target_url: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.Literals(['all', 'sms_mo', 'dlr', 'voice_status'])),
          request_method: Schema.Literals(['POST', 'JSON', 'GET']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
