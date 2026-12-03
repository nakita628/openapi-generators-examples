import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { MonitorSchema } from '../components'

export const subusersHandler = new Hono()
  .get(
    '/subusers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address of the subuser.' }),
          ips: Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ).annotate({ description: 'The IP addresses that should be assigned to this subuser.' }),
          password: Schema.String.annotate({
            description: 'The password this subuser will use when logging into SendGrid.',
          }),
          username: Schema.String.annotate({ description: 'The username for this subuser.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              email: 'John@example.com',
              ips: ['1.1.1.1', '2.2.2.2'],
              password: 'johns_password',
              username: 'John@example.com',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/reputations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ usernames: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
          subusers: Schema.String,
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/monthly',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String,
          subuser: Schema.optionalKey(Schema.String),
          sort_by_metric: Schema.Literals([
            'blocks',
            'bounces',
            'clicks',
            'delivered',
            'opens',
            'requests',
            'unique_clicks',
            'unique_opens',
            'unsubscribes',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('delivered'))),
          sort_by_direction: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/sums',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by_direction: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          aggregated_by: Schema.optionalKey(Schema.String),
          sort_by_metric: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('delivered')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subusers/:subuser_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this subuser is disabled. True means disabled, False means enabled.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ disabled: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/ips',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ).annotate({
          description: 'The IP addresses you would like to assign to the subuser.',
          jsonSchemaExamples: [['127.0.0.1']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/monitor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/monitor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MonitorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers/:subuser_name/monitor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MonitorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name/monitor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/stats/monthly',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String,
          sort_by_metric: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('delivered')),
          ),
          sort_by_direction: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
