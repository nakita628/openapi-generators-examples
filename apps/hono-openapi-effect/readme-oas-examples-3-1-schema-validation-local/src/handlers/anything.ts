import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const anythingHandler = new Hono()
  .get(
    '/anything/numbers',
    describeRoute({
      summary: 'Number validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'id-required': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(20),
              Schema.isMultipleOf(2),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-optional': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(20),
              Schema.isMultipleOf(2),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required-schema-v4': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required-schema-v5': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required-schema-v6': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required-schema-v7': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required-schema-v2019': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required-schema-v2020': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-optional': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/strings',
    describeRoute({
      summary: 'String validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'name-length-required': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('this is a default')))
            .annotate({ jsonSchemaExamples: ['this is an example'] }),
          'name-length-optional': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('this is a default')))
            .annotate({ jsonSchemaExamples: ['this is an example'] }),
          'name-pattern-required': Schema.String.check(Schema.isPattern(/a\w+b/))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('aDEFAULTb')))
            .annotate({ jsonSchemaExamples: ['aEXAMPLEb'] }),
          'name-pattern-optional': Schema.String.check(Schema.isPattern(/a\w+b/))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('aDEFAULTb')))
            .annotate({ jsonSchemaExamples: ['aEXAMPLEb'] }),
          'complex-pattern-required': Schema.String.check(
            Schema.isPattern(
              /^(?:\{[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7}\}|[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/jsonschema-formats',
    describeRoute({
      summary: 'Formats defined by JSON Schema',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'date-time': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('1985-04-12T23:20:50.52Z')))
            .annotate({ jsonSchemaExamples: ['1996-12-19T16:39:57-08:00'] }),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('1985-04-12')))
            .annotate({ jsonSchemaExamples: ['1996-12-19'] }),
          time: Schema.String.check(
            Schema.isPattern(
              /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('23:20:50.52')))
            .annotate({ jsonSchemaExamples: ['16:39:57-08:00'] }),
          duration: Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('TBD')))
            .annotate({ jsonSchemaExamples: ['TBD'] }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('default@readme.io')))
            .annotate({ jsonSchemaExamples: ['example@readme.io'] }),
          'idn-email': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('用户@例子.广告')),
          ).annotate({ jsonSchemaExamples: ['अजय@डाटा.भारत'] }),
          hostname: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('readme.io')))
            .annotate({ jsonSchemaExamples: ['readme.com'] }),
          'idn-hostname': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Bücher.example')),
          ).annotate({ jsonSchemaExamples: ['Bücher.example'] }),
          ipv4: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('127.0.0.1')))
            .annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          ipv6: Schema.String.check(
            Schema.isPattern(
              /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('0:0:0:0:0:0:0:1')))
            .annotate({ jsonSchemaExamples: ['0:0:0:0:0:0:0:1'] }),
          uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
            .pipe(
              Schema.withDecodingDefaultType(Effect.succeed('http://www.ietf.org/rfc/rfc2396.txt')),
            )
            .annotate({ jsonSchemaExamples: ['mailto:John.Doe@example.com'] }),
          'uri-reference': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('/default')),
          ).annotate({ jsonSchemaExamples: ['/example'] }),
          iri: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('https://en.wiktionary.org/wiki/Ῥόδος')),
          ).annotate({ jsonSchemaExamples: ['https://en.wiktionary.org/wiki/ῥόδον'] }),
          'iri-reference': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('/wiki/Ῥόδος')),
          ).annotate({ jsonSchemaExamples: ['/wiki/ῥόδον'] }),
          uuid: Schema.String.check(Schema.isUUID())
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('123e4567-e89b-12d3-a456-426614174000'),
              ),
            )
            .annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426652340000'] }),
          'uri-template': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('http://example.com/search{?q,lang}')),
          ).annotate({ jsonSchemaExamples: ['http://example.com/dictionary/{term:1}/{term}'] }),
          'json-pointer': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('#/foo')),
          ).annotate({ jsonSchemaExamples: ['#/a~1b'] }),
          'relative-json-pointer': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1/nested/objects')),
          ).annotate({ jsonSchemaExamples: ['2/foo/0'] }),
          regex: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('/default/')),
          ).annotate({ jsonSchemaExamples: ['/[Ee]xample/'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/oas-formats',
    describeRoute({
      summary: 'Formats defined by OAS',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          int32: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12345)))
            .annotate({ jsonSchemaExamples: ['23456'] }),
          int64: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(3000000000n)))
            .annotate({ jsonSchemaExamples: ['4000000000'] }),
          float: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: ['2.0'] }),
          double: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(3000000000)))
            .annotate({ jsonSchemaExamples: ['4000000000.0'] }),
          byte: Schema.optionalKey(Schema.String),
          binary: Schema.optionalKey(Schema.instanceOf(File)),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['******'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/booleans',
    describeRoute({
      summary: 'Booleans',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tf-required': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [false] }),
          'tf-optional': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
