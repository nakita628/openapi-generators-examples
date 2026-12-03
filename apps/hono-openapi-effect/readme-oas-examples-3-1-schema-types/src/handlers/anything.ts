import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { StringEnumSchema, CircularSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/strings',
    describeRoute({
      operationId: 'string_formatSupport',
      summary: '`format` data types',
      description:
        'Handling of `format` data types on `type: string` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)',
      tags: ['Strings'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          binary: Schema.optionalKey(Schema.instanceOf(File)),
          'binary (with default)': Schema.instanceOf(File).pipe(
            Schema.withDecodingDefault(
              Effect.succeed('data:text/plain;name=file1.txt;base64,dGVzdDE='),
            ),
          ),
          blob: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Strings with `format: blob` should render a `<textarea>`.',
              jsonSchemaExamples: ['This is some example content for this parameter.'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'date (with pattern)': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/(\d{4})-(\d{2})-(\d{2})/),
            ).annotate({
              description: 'This accepts a pattern of matching `(\\d{4})-(\\d{2})-(\\d{2})`',
            }),
          ),
          'date-time': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Unsupported due to the varying ways that `date-time` is utilized in API definitions for representing dates, the [lack of wide browser support for the input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/datetime-local#Browser_compatibility), and that it's not [RFC 3339](https://tools.ietf.org/html/rfc3339) compliant.",
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Strings with `format: html` should render a `<textarea>`.',
            }),
          ),
          json: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a special ReadMe data type to render a `<textarea>` to be parsed as JSON',
            }),
          ),
          string: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          'password (minLength: 5, maxLength: 20)': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ).annotate({
              description:
                'This `format: password` input has a `minLength` and `maxLength` configured.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'unknown-format': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/strings',
    describeRoute({
      operationId: 'string_schemaSupport',
      summary: 'String support',
      description:
        'Support and handling of `type: string` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Strings'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stock: Schema.optionalKey(Schema.String),
          'description (markdown)': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a string with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          title: Schema.optionalKey(Schema.String),
          required: Schema.String.annotate({ description: 'This string should be required.' }),
          default: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default value')),
          ).annotate({ description: 'This string has a `default` of `default value`.' }),
          'default (null)': Schema.optionalKey(
            Schema.String.annotate({ description: 'This string has a `default` of `null`.' }),
          ),
          'default (required)': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default value')),
          ).annotate({
            description: 'This string has a `default` of `default value` and is required.',
          }),
          nullable: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'This string has is `nullable`.',
            }),
          ),
          enum: Schema.optionalKey(Schema.Literals(['available', 'pending', 'sold'])),
          'enum (with default)': Schema.Literals(['available', 'pending', 'sold'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('available')))
            .annotate({ description: 'This enum has a `default` of `available`.' }),
          'enum (with default and required)': Schema.Literals(['available', 'pending', 'sold'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('available')))
            .annotate({ description: 'This enum has a `default` of `available` and is required.' }),
          'enum (with empty option)': Schema.optionalKey(
            Schema.Literals(['', 'available', 'pending', 'sold']).annotate({
              description:
                'This enum has a an empty string (`""`) as one of its available options.',
            }),
          ),
          'enum (with empty option and empty default)': Schema.Literal('')
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({
              description:
                'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/strings/top-level-payloads',
    describeRoute({
      operationId: 'string_topLevel',
      summary: 'Top-level payloads',
      description:
        "Handling of a `requestBody` payload that's a single `type: string`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      tags: ['Strings'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/strings/top-level-payloads',
    describeRoute({
      operationId: 'string_topLevelJSON',
      summary: 'Top-level payloads (JSON)',
      description:
        "Handling of a `requestBody` payload that's a single `type: string` but `format: json`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      tags: ['Strings'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/numbers',
    describeRoute({
      operationId: 'number_formatSupport',
      summary: '`format` data types',
      description:
        'Handling `format` data types on `type: integer` and `type: number` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)',
      tags: ['Numbers'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integer (format: int8)': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'integer (format: uint8)': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'integer (format: int16)': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'integer (format: uint16)': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'integer (format: int32)': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'integer (format: int32, multipleOf: 2)': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isMultipleOf(2)).annotate({
              description:
                'This `integer` input has `multipleOf: 2` set on itself to control the increment/decrement value set.',
            }),
          ),
          'integer (format: uint32)': Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
          'integer (format: int64)': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          'integer (format: uint64)': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
          ),
          'number (format: float)': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          'number (format: double)': Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/numbers',
    describeRoute({
      operationId: 'number_schemaSupport',
      summary: 'Number support',
      description:
        'Support and handling of `type: integer` and `type: number` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Numbers'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integer (stock)': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'integer (markdown description)': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'This is an `integer` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          'integer (title)': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'integer (required)': Schema.Number.check(Schema.isInt()).annotate({
            description: 'This integer should be required.',
          }),
          'integer (default)': Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1234)))
            .annotate({ description: 'This integer has a `default` of `1234`.' }),
          'integer (default null)': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'This integer has a `default` of `null`.',
            }),
          ),
          'integer (default, required)': Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1234)))
            .annotate({ description: 'This integer has a `default` of `1234` and is required.' }),
          'integer (nullable)': Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'This integer is `nullable`.',
            }),
          ),
          'integer (minimum / maximum)': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({
              description: 'This integer has a `minimum` of `100` and `maximum` of `999`.',
            }),
          ),
          'number (stock)': Schema.optionalKey(Schema.Number),
          'number (markdown description)': Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'This is a `number` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          'number (title)': Schema.optionalKey(Schema.Number),
          'number (required)': Schema.Number.annotate({
            description: 'This number should be required.',
          }),
          'number (default)': Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(12.34)),
          ).annotate({ description: 'This number has a `default` of `12.34`.' }),
          'number (default, required)': Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(12.34)),
          ).annotate({ description: 'This number has a `default` of `12.34` and is required.' }),
          'number (default null)': Schema.optionalKey(
            Schema.Number.annotate({ description: 'This number has a `default` of `null`.' }),
          ),
          'number (nullable)': Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ description: 'This number is `nullable`..' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/numbers',
    describeRoute({
      operationId: 'number_topLevel',
      summary: 'Top-level payloads',
      description:
        "Handling of a `requestBody` payload that's a single `type: integer`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      tags: ['Numbers'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/booleans',
    describeRoute({
      operationId: 'boolean_schemaSupport',
      summary: 'Boolean support',
      description:
        'Support and handling of `type: boolean` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Booleans'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stock: Schema.optionalKey(Schema.Boolean),
          'description (markdown)': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This is a `boolean` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          title: Schema.optionalKey(Schema.Boolean),
          required: Schema.Boolean.annotate({ description: 'This boolean should be required.' }),
          default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'This boolean has a `default` of `false`.',
          }),
          'default (required)': Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'This boolean has a `default` of `false`.' }),
          'inferred from enum': Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description:
                'Though this is missing a `type` declaration it should be treated as `boolean` because it contains an enum of `true` and `false`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/booleans',
    describeRoute({
      operationId: 'boolean_topLevel',
      summary: 'Top-level payloads',
      description:
        "Handling of a `requestBody` payload that's a single `type: boolean`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      tags: ['Booleans'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Boolean)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/arrays',
    describeRoute({
      operationId: 'array_schemaSupport',
      summary: 'Array support',
      description:
        'Support and handling of `type: array` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Arrays'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stock: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          'with markdown description': Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'This is an `array` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          'with title': Schema.optionalKey(Schema.Array(Schema.Unknown)),
          'array<any>': Schema.optionalKey(Schema.Array(Schema.Unknown)),
          'array<any> (but no `items` property)': Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Techncally this is a malformed schema, but we support it (for legacy reasons) and repair it to have `items: {}` when we generate JSON Schema for the form.\n\nThough its supported, not all OpenAPI validators allow it though so our support may regress at some point in the future.',
            }),
          ),
          'array<string>': Schema.optionalKey(Schema.Array(Schema.String)),
          'array<string> (with overall `null` default)': Schema.optionalKey(
            Schema.Array(Schema.String),
          ),
          'array<string> (loaded via a $ref)': Schema.optionalKey(Schema.Array(StringEnumSchema)),
          'array<integer>': Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          'array<number>': Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          ),
          'array<boolean>': Schema.optionalKey(Schema.Array(Schema.Boolean)),
          'array<object>': Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                string: Schema.optionalKey(Schema.String),
                integer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                number: Schema.optionalKey(Schema.Number),
                boolean: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          'array<object> (additionalProperties)': Schema.optionalKey(Schema.Array(Schema.Unknown)),
          'array<array<object>>': Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Struct({ string: Schema.optionalKey(Schema.String) })),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/arrays/top-level-payloads',
    describeRoute({
      operationId: 'array_topLevelObjects',
      summary: 'Top-level payloads (objects)',
      description:
        "Handling of a `requestBody` payload that's a `type: array` composed of objects.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      tags: ['Arrays'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            string: Schema.optionalKey(Schema.String),
            integer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            number: Schema.optionalKey(Schema.Number),
            boolean: Schema.optionalKey(Schema.Boolean),
            array: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            object: Schema.optionalKey(Schema.Unknown),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/arrays/top-level-payloads',
    describeRoute({
      operationId: 'array_topLevelPrimitives',
      summary: 'Top-level payloads (primitives)',
      description:
        "Handling of a `requestBody` payload that's a `type: array` composed of primitives.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      tags: ['Arrays'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/objects',
    describeRoute({
      operationId: 'object_schemaSupport',
      summary: 'Object support',
      description:
        'Support and handling of `type: object` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Objects'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.optionalKey(
            Schema.Struct({
              string: Schema.optionalKey(Schema.String),
              integer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              number: Schema.optionalKey(Schema.Number),
              object: Schema.optionalKey(
                Schema.Struct({ string: Schema.optionalKey(Schema.String) }),
              ),
              array: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          'object (with `title`)': Schema.optionalKey(
            Schema.Struct({
              string: Schema.optionalKey(Schema.String),
              integer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              number: Schema.optionalKey(Schema.Number),
              object: Schema.optionalKey(
                Schema.Struct({ string: Schema.optionalKey(Schema.String) }),
              ),
              array: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          'object (without an explicit `type`)': Schema.optionalKey(
            Schema.Struct({
              property1: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
              property2: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            }).annotate({
              description:
                'Though this object is missing an explicit `type: object` property it should still be recognized as an object because it has `properties`.',
            }),
          ),
          'object (additionalProperties)': Schema.optionalKey(Schema.Unknown),
          'object (without `properties`)': Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Because this object is missing a `properties` declaration we should treat it as if `additionalProperties: true` were present on it so the enduser can still use it with the form.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/null',
    describeRoute({
      operationId: 'null_schemaSupport',
      summary: 'Null support',
      description:
        'Support and handling of `type: null` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Null'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ stock: Schema.optionalKey(Schema.Null) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/mixed',
    describeRoute({
      operationId: 'mixed_schemaSupport',
      summary: 'Mixed support',
      description:
        'Support and handling of mixed `type: [...]` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Mixed'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'string and number': Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Number]).annotate({
              description: 'This can be either a `string` or a `number`.',
            }),
          ),
          'string and boolean': Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Boolean]).annotate({
              description: 'This can be either a `string` or a `boolean`.',
            }),
          ),
          'string and null': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'This can be either a `string` or `null`.',
            }),
          ),
          'boolean and null': Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'This can be either a `boolean` or `null`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/circular',
    describeRoute({
      operationId: 'circular_handling',
      summary: 'Nested circular $ref',
      description:
        'Handling of a nested `$ref` that recursively references itself.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#referenceObject)\n\n* [3.1.0 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#referenceObject)',
      tags: ['Circular references'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ circular: Schema.optionalKey(CircularSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/circular',
    describeRoute({
      operationId: 'circular_topLevel',
      summary: 'Top-level circular $ref',
      description:
        'Handling of a top-level request body `$ref` that recursively references itself.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#referenceObject)\n\n* [3.1.0 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#referenceObject)',
      tags: ['Circular references'],
    }),
    validator('json', Schema.toStandardSchemaV1(CircularSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/raw_body/top-level-payloads',
    describeRoute({
      operationId: 'raw_body_topLevel',
      summary: 'Top-level RAW_BODY (string)',
      description:
        "This is a special value on ReadMe to denote a top level property. This can be done better using JSON Schema, but from ReadMe's dash, this is the only way to do it.\n\n<https://docs.readme.com/docs/raw-body-content>",
      tags: ['ReadMe-flavors'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ RAW_BODY: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/raw_body/top-level-payloads',
    describeRoute({
      operationId: 'raw_body_topLevelJSON',
      summary: 'Top-level RAW_BODY (JSON)',
      description:
        "This is a special value on ReadMe to denote a top level property. This can be done better using JSON Schema, but from ReadMe's dash, this is the only way to do it.\n\n<https://docs.readme.com/docs/raw-body-content>",
      tags: ['ReadMe-flavors'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ RAW_BODY: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/quirks',
    describeRoute({
      operationId: 'quirks_missingType',
      summary: 'Missing schema type',
      description:
        'Handling cases for when `type` is missing from a schema.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Quirks'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'missing type': Schema.Unknown.pipe(
            Schema.withDecodingDefault(Effect.succeed('default value')),
          ).annotate({
            description:
              'Though this request body property is missing a `type` declaration we should stil render a `string` input box so that the user can interact with it.',
          }),
          'missing type (on completely empty schema)': Schema.optionalKey(Schema.Unknown),
          'implicit array': Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "This array property is missing an explicit `type: array` but since it has an `items` declaration we're implicitly treating it as an array.",
            }),
          ),
          'implicit object': Schema.Struct({
            name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('buster'))),
          }).annotate({
            description:
              "This object property is missing an explicit `type: object` but since it has an `properties` declaration we're implicitly treating it as an object.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/quirks/polymorphism',
    describeRoute({
      operationId: 'quirks_entirelyIncompatibleAllOf',
      summary: 'Incompatible allOf schemas on a root requestBody',
      description:
        "When an `allOf` sits at the top of a request body schema and it cannot be merged, we're unable to render out anything for an input because there's no usable schema for us.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)",
      tags: ['Quirks'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.check(
          Schema.makeFilter((input) => Schema.is(Schema.Number.check(Schema.isInt()))(input)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/quirks/polymorphism',
    describeRoute({
      operationId: 'quirks_incompatibleNestedAllOf',
      summary: 'Incompatible nested allOf schemas',
      description:
        'Handling cases for when a nested `allOf` cannot be merged together.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Quirks'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incompatible: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => Schema.is(Schema.Number.check(Schema.isInt()))(input)),
            ).annotate({
              description:
                "This property consists of an `allOf` of a `string` and an `integer` schema. Since these two schemas are incompatible and we're unable to merge them per the `allOf` rules, we instead eliminate the `allOf` and render out a `string` instead.\n\nThis is obviously less than ideal but it assures that the user can still interact with the property.",
            }),
          ),
          compatible: Schema.optionalKey(
            Schema.Struct({
              ...Schema.Struct({ name: Schema.optionalKey(Schema.String) }).fields,
              ...Schema.Struct({
                name: Schema.optionalKey(
                  Schema.Unknown.annotate({ jsonSchemaExamples: ['buster'] }),
                ),
              }).fields,
            }).annotate({
              description:
                'Unlike the `incompatible` property above this `allOf` consists of two objects that **can** be merged.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/quirks/polymorphism',
    describeRoute({
      operationId: 'quirks_partiallyUsableIncompatibleAllOf',
      summary: 'Incompatible allOf schemas on a root requestBody (with other schema properties)',
      description:
        "Like `quirks_entirelyIncompatibleAllOf`, when we're to merge an `allOf` together we eliminate it, however this schema here has additional properties (`description`) alongside that `allOf` so it's not a wholly empty schema and we can use it. Unfortunately since we don't have any of the real data for the request body to use we treat this as a string input with a `format` of `json` so that the user can input a raw JSON input to make their request with.\n\nUnfortunately in this case we don't support `description` on the root schema so it won't show up, but a large input box still will for the user. Obviously all of this less than ideal as we're losing request body schema data but since the `allOf` present is incompatible it's unusable and this is the best we can do under the circumstances.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)",
      tags: ['Quirks'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.check(
          Schema.makeFilter((input) => Schema.is(Schema.Number.check(Schema.isInt()))(input)),
        ).annotate({ description: 'I am a description' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
