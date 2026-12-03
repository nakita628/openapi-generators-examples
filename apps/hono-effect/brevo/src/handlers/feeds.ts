import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          authType: Schema.optionalKey(Schema.Literals(['basic', 'token', 'noAuth'])),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the feed',
            jsonSchemaExamples: ['Product Catalog Feed'],
          }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the external data source',
            jsonSchemaExamples: ['https://api.example.com/products'],
          }),
          authType: Schema.Literals(['basic', 'token', 'noAuth'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('noAuth')))
            .annotate({
              description: 'Authentication type for accessing the feed',
              jsonSchemaExamples: ['token'],
            }),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: "Username for basic authentication (required if authType is 'basic')",
              jsonSchemaExamples: ['api_user'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: "Password for basic authentication (required if authType is 'basic')",
              jsonSchemaExamples: ['secure_pass123'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: "Token for token-based authentication (required if authType is 'token')",
              jsonSchemaExamples: ['token_abc123'],
            }),
          ),
          maxRetries: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
            .annotate({
              description: 'Maximum number of retry attempts for failed requests',
              jsonSchemaExamples: [3],
            }),
          cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether to cache the feed response',
            jsonSchemaExamples: [true],
          }),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Header name',
                  jsonSchemaExamples: ['Authorization'],
                }),
                value: Schema.String.annotate({
                  description: 'Header value',
                  jsonSchemaExamples: ['Bearer xyz789'],
                }),
              }),
            ).annotate({ description: 'Custom HTTP headers for the feed request' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/:uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feeds/:uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the feed',
              jsonSchemaExamples: ['Updated Product Catalog'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the external data source',
              jsonSchemaExamples: ['https://api.newstore.com/products/v2'],
            }),
          ),
          authType: Schema.optionalKey(
            Schema.Literals(['basic', 'token', 'noAuth']).annotate({
              description: 'Authentication type for accessing the feed',
              jsonSchemaExamples: ['token'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username for basic authentication',
              jsonSchemaExamples: ['apiuser'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password for basic authentication',
              jsonSchemaExamples: ['newsecurepass456'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Token for token-based authentication',
              jsonSchemaExamples: ['newabc123token789'],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Header name',
                  jsonSchemaExamples: ['X-API-Version'],
                }),
                value: Schema.String.annotate({
                  description: 'Header value',
                  jsonSchemaExamples: ['v2'],
                }),
              }),
            ).annotate({ description: 'Custom HTTP headers for the feed request' }),
          ),
          maxRetries: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(5),
            ).annotate({
              description: 'Maximum number of retry attempts for failed requests',
              jsonSchemaExamples: [3],
            }),
          ),
          cache: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to cache the feed response',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/feeds/:uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
