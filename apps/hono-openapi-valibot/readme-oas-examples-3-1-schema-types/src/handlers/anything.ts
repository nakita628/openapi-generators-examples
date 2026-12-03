import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        binary: v.optional(v.file()),
        'binary (with default)': v.optional(
          v.file(),
          'data:text/plain;name=file1.txt;base64,dGVzdDE=',
        ),
        blob: v.optional(
          v.pipe(
            v.string(),
            v.description('Strings with `format: blob` should render a `<textarea>`.'),
            v.metadata({ examples: ['This is some example content for this parameter.'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'date (with pattern)': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(/(\d{4})-(\d{2})-(\d{2})/),
            ),
            v.description('This accepts a pattern of matching `(\\d{4})-(\\d{2})-(\\d{2})`'),
          ),
        ),
        'date-time': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Unsupported due to the varying ways that `date-time` is utilized in API definitions for representing dates, the [lack of wide browser support for the input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/datetime-local#Browser_compatibility), and that it's not [RFC 3339](https://tools.ietf.org/html/rfc3339) compliant.",
            ),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.description('Strings with `format: html` should render a `<textarea>`.'),
          ),
        ),
        json: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a special ReadMe data type to render a `<textarea>` to be parsed as JSON',
            ),
          ),
        ),
        string: v.optional(v.string()),
        password: v.optional(v.string()),
        'password (minLength: 5, maxLength: 20)': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(20)),
            v.description(
              'This `format: password` input has a `minLength` and `maxLength` configured.',
            ),
          ),
        ),
        url: v.optional(v.pipe(v.string(), v.url())),
        'unknown-format': v.optional(v.string()),
      }),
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
      v.object({
        stock: v.optional(v.string()),
        'description (markdown)': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a string with a **markdown** description: [link](ref:action-object)',
            ),
          ),
        ),
        title: v.optional(v.string()),
        required: v.pipe(v.string(), v.description('This string should be required.')),
        default: v.pipe(
          v.optional(v.string(), 'default value'),
          v.description('This string has a `default` of `default value`.'),
        ),
        'default (null)': v.optional(
          v.pipe(v.string(), v.description('This string has a `default` of `null`.')),
        ),
        'default (required)': v.pipe(
          v.optional(v.string(), 'default value'),
          v.description('This string has a `default` of `default value` and is required.'),
        ),
        nullable: v.optional(
          v.pipe(v.nullable(v.string()), v.description('This string has is `nullable`.')),
        ),
        enum: v.optional(v.picklist(['available', 'pending', 'sold'])),
        'enum (with default)': v.pipe(
          v.optional(v.picklist(['available', 'pending', 'sold']), 'available'),
          v.description('This enum has a `default` of `available`.'),
        ),
        'enum (with default and required)': v.pipe(
          v.optional(v.picklist(['available', 'pending', 'sold']), 'available'),
          v.description('This enum has a `default` of `available` and is required.'),
        ),
        'enum (with empty option)': v.optional(
          v.pipe(
            v.picklist(['', 'available', 'pending', 'sold']),
            v.description(
              'This enum has a an empty string (`""`) as one of its available options.',
            ),
          ),
        ),
        'enum (with empty option and empty default)': v.pipe(
          v.optional(v.literal(''), ''),
          v.description(
            'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
          ),
        ),
      }),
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
    validator('json', v.string()),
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
    validator('json', v.string()),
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
      v.partial(
        v.object({
          'integer (format: int8)': v.pipe(v.number(), v.integer()),
          'integer (format: uint8)': v.pipe(v.number(), v.integer()),
          'integer (format: int16)': v.pipe(v.number(), v.integer()),
          'integer (format: uint16)': v.pipe(v.number(), v.integer()),
          'integer (format: int32)': v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'integer (format: int32, multipleOf: 2)': v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.multipleOf(2),
            ),
            v.description(
              'This `integer` input has `multipleOf: 2` set on itself to control the increment/decrement value set.',
            ),
          ),
          'integer (format: uint32)': v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(4294967295),
          ),
          'integer (format: int64)': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'integer (format: uint64)': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
          ),
          'number (format: float)': v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          'number (format: double)': v.number(),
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
      v.object({
        'integer (stock)': v.optional(v.pipe(v.number(), v.integer())),
        'integer (markdown description)': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'This is an `integer` with a **markdown** description: [link](ref:action-object)',
            ),
          ),
        ),
        'integer (title)': v.optional(v.pipe(v.number(), v.integer())),
        'integer (required)': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('This integer should be required.'),
        ),
        'integer (default)': v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1234),
          v.description('This integer has a `default` of `1234`.'),
        ),
        'integer (default null)': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('This integer has a `default` of `null`.'),
          ),
        ),
        'integer (default, required)': v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1234),
          v.description('This integer has a `default` of `1234` and is required.'),
        ),
        'integer (nullable)': v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('This integer is `nullable`.'),
          ),
        ),
        'integer (minimum / maximum)': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999)),
            v.description('This integer has a `minimum` of `100` and `maximum` of `999`.'),
          ),
        ),
        'number (stock)': v.optional(v.number()),
        'number (markdown description)': v.optional(
          v.pipe(
            v.number(),
            v.description(
              'This is a `number` with a **markdown** description: [link](ref:action-object)',
            ),
          ),
        ),
        'number (title)': v.optional(v.number()),
        'number (required)': v.pipe(v.number(), v.description('This number should be required.')),
        'number (default)': v.pipe(
          v.optional(v.number(), 12.34),
          v.description('This number has a `default` of `12.34`.'),
        ),
        'number (default, required)': v.pipe(
          v.optional(v.number(), 12.34),
          v.description('This number has a `default` of `12.34` and is required.'),
        ),
        'number (default null)': v.optional(
          v.pipe(v.number(), v.description('This number has a `default` of `null`.')),
        ),
        'number (nullable)': v.optional(
          v.pipe(v.nullable(v.number()), v.description('This number is `nullable`..')),
        ),
      }),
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
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
      v.object({
        stock: v.optional(v.boolean()),
        'description (markdown)': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This is a `boolean` with a **markdown** description: [link](ref:action-object)',
            ),
          ),
        ),
        title: v.optional(v.boolean()),
        required: v.pipe(v.boolean(), v.description('This boolean should be required.')),
        default: v.pipe(
          v.optional(v.boolean(), false),
          v.description('This boolean has a `default` of `false`.'),
        ),
        'default (required)': v.pipe(
          v.optional(v.boolean(), false),
          v.description('This boolean has a `default` of `false`.'),
        ),
        'inferred from enum': v.optional(
          v.pipe(
            v.union([v.literal(true), v.literal(false)]),
            v.description(
              'Though this is missing a `type` declaration it should be treated as `boolean` because it contains an enum of `true` and `false`.',
            ),
          ),
        ),
      }),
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
    validator('json', v.boolean()),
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
      v.partial(
        v.object({
          stock: v.array(v.any()),
          'with markdown description': v.pipe(
            v.array(v.any()),
            v.description(
              'This is an `array` with a **markdown** description: [link](ref:action-object)',
            ),
          ),
          'with title': v.array(v.any()),
          'array<any>': v.array(v.any()),
          'array<any> (but no `items` property)': v.pipe(
            v.array(v.any()),
            v.description(
              'Techncally this is a malformed schema, but we support it (for legacy reasons) and repair it to have `items: {}` when we generate JSON Schema for the form.\n\nThough its supported, not all OpenAPI validators allow it though so our support may regress at some point in the future.',
            ),
          ),
          'array<string>': v.array(v.string()),
          'array<string> (with overall `null` default)': v.array(v.string()),
          'array<string> (loaded via a $ref)': v.array(StringEnumSchema),
          'array<integer>': v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          'array<number>': v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          'array<boolean>': v.array(v.boolean()),
          'array<object>': v.array(
            v.partial(
              v.object({
                string: v.string(),
                integer: v.pipe(v.number(), v.integer()),
                number: v.number(),
                boolean: v.boolean(),
              }),
            ),
          ),
          'array<object> (additionalProperties)': v.array(v.any()),
          'array<array<object>>': v.array(v.array(v.partial(v.object({ string: v.string() })))),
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
      v.array(
        v.partial(
          v.object({
            string: v.string(),
            integer: v.pipe(v.number(), v.integer()),
            number: v.number(),
            boolean: v.boolean(),
            array: v.array(v.any()),
            object: v.any(),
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
    validator('json', v.array(v.string())),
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
      v.partial(
        v.object({
          object: v.partial(
            v.object({
              string: v.string(),
              integer: v.pipe(v.number(), v.integer()),
              number: v.number(),
              object: v.partial(v.object({ string: v.string() })),
              array: v.array(v.string()),
            }),
          ),
          'object (with `title`)': v.partial(
            v.object({
              string: v.string(),
              integer: v.pipe(v.number(), v.integer()),
              number: v.number(),
              object: v.partial(v.object({ string: v.string() })),
              array: v.array(v.string()),
            }),
          ),
          'object (without an explicit `type`)': v.pipe(
            v.partial(
              v.object({
                property1: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                property2: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.description(
              'Though this object is missing an explicit `type: object` property it should still be recognized as an object because it has `properties`.',
            ),
          ),
          'object (additionalProperties)': v.any(),
          'object (without `properties`)': v.pipe(
            v.object({}),
            v.description(
              'Because this object is missing a `properties` declaration we should treat it as if `additionalProperties: true` were present on it so the enduser can still use it with the form.',
            ),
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
    validator('json', v.partial(v.object({ stock: v.null() }))),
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
      v.partial(
        v.object({
          'string and number': v.pipe(
            v.union([v.string(), v.number()]),
            v.description('This can be either a `string` or a `number`.'),
          ),
          'string and boolean': v.pipe(
            v.union([v.string(), v.boolean()]),
            v.description('This can be either a `string` or a `boolean`.'),
          ),
          'string and null': v.pipe(
            v.nullable(v.string()),
            v.description('This can be either a `string` or `null`.'),
          ),
          'boolean and null': v.pipe(
            v.nullable(v.boolean()),
            v.description('This can be either a `boolean` or `null`.'),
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
    validator('json', v.partial(v.object({ circular: CircularSchema }))),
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
    validator('json', CircularSchema),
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
    validator('json', v.partial(v.object({ RAW_BODY: v.string() }))),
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
    validator('json', v.partial(v.object({ RAW_BODY: v.string() }))),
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
      v.object({
        'missing type': v.pipe(
          v.optional(v.any(), 'default value'),
          v.description(
            'Though this request body property is missing a `type` declaration we should stil render a `string` input box so that the user can interact with it.',
          ),
        ),
        'missing type (on completely empty schema)': v.optional(v.any()),
        'implicit array': v.optional(
          v.pipe(
            v.any(),
            v.description(
              "This array property is missing an explicit `type: array` but since it has an `items` declaration we're implicitly treating it as an array.",
            ),
          ),
        ),
        'implicit object': v.optional(
          v.pipe(
            v.object({ name: v.optional(v.string(), 'buster') }),
            v.description(
              "This object property is missing an explicit `type: object` but since it has an `properties` declaration we're implicitly treating it as an object.",
            ),
          ),
        ),
      }),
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
    validator('json', v.intersect([v.string(), v.pipe(v.number(), v.integer())])),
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
      v.partial(
        v.object({
          incompatible: v.pipe(
            v.intersect([v.string(), v.pipe(v.number(), v.integer())]),
            v.description(
              "This property consists of an `allOf` of a `string` and an `integer` schema. Since these two schemas are incompatible and we're unable to merge them per the `allOf` rules, we instead eliminate the `allOf` and render out a `string` instead.\n\nThis is obviously less than ideal but it assures that the user can still interact with the property.",
            ),
          ),
          compatible: v.pipe(
            v.intersect([
              v.partial(v.object({ name: v.string() })),
              v.partial(v.object({ name: v.pipe(v.any(), v.metadata({ examples: ['buster'] })) })),
            ]),
            v.description(
              'Unlike the `incompatible` property above this `allOf` consists of two objects that **can** be merged.',
            ),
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
      v.pipe(
        v.intersect([v.string(), v.pipe(v.number(), v.integer())]),
        v.description('I am a description'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
