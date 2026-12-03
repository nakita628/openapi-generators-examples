import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const machinesHandler = new Hono()
  .get(
    '/machines',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created_at')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the machine' }),
          scoped_machines: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(150))
              .annotate({
                description:
                  'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
              }),
          ),
          default_token_ttl: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(315360000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
            .annotate({
              description:
                'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/machines/:machine_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the machine' }),
          ),
          default_token_ttl: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(315360000),
            ).annotate({
              description:
                'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id/secret_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/secret_key/rotate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          previous_token_ttl: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(28800),
          ).annotate({
            description:
              'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to_machine_id: Schema.String.annotate({
            description: 'The ID of the machine that will be scoped to the current machine',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id/scopes/:other_machine_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ machine_id: Schema.String, other_machine_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
