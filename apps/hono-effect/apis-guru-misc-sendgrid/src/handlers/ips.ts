import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(Schema.String),
          exclude_whitelabels: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          subuser: Schema.optionalKey(Schema.String),
          sort_by_direction: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The amount of IPs to add to the account.',
          }),
          subusers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of usernames to be assigned a send IP.',
            }),
          ),
          warmup: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether or not to warmup the IPs being added.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              count: 90323478,
              subusers: ['subuser1', 'subuser2'],
              user_can_send: true,
              warmup: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/assigned', (c) => { throw new Error('Not implemented') })
  .get('/ips/pools', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/pools',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The name of your new IP pool.' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'marketing' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/pools/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ips/pools/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The new name for your IP pool.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ name: 'new_pool_name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pools/:pool_name/ips',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address that you want to add to the named pool.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ ip: '0.0.0.0' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name/ips/:ip',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String, ip: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/remaining', (c) => { throw new Error('Not implemented') })
  .get('/ips/warmup', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/warmup',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address that you want to begin warming up.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ ip: '0.0.0.0' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/warmup/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/warmup/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
