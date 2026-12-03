import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StringEnumSchema, CircularSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          binary: Type.Optional(Type.String()),
          'binary (with default)': Type.Optional(
            Type.String({ default: 'data:text/plain;name=file1.txt;base64,dGVzdDE=' }),
          ),
          blob: Type.Optional(
            Type.String({
              description: 'Strings with `format: blob` should render a `<textarea>`.',
              examples: ['This is some example content for this parameter.'],
            }),
          ),
          date: Type.Optional(Type.String({ format: 'date' })),
          'date (with pattern)': Type.Optional(
            Type.String({
              format: 'date',
              pattern: '(\\d{4})-(\\d{2})-(\\d{2})',
              description: 'This accepts a pattern of matching `(\\d{4})-(\\d{2})-(\\d{2})`',
            }),
          ),
          'date-time': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                "Unsupported due to the varying ways that `date-time` is utilized in API definitions for representing dates, the [lack of wide browser support for the input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/datetime-local#Browser_compatibility), and that it's not [RFC 3339](https://tools.ietf.org/html/rfc3339) compliant.",
            }),
          ),
          html: Type.Optional(
            Type.String({
              description: 'Strings with `format: html` should render a `<textarea>`.',
            }),
          ),
          json: Type.Optional(
            Type.String({
              description:
                'This is a special ReadMe data type to render a `<textarea>` to be parsed as JSON',
            }),
          ),
          string: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          'password (minLength: 5, maxLength: 20)': Type.Optional(
            Type.String({
              minLength: 5,
              maxLength: 20,
              description:
                'This `format: password` input has a `minLength` and `maxLength` configured.',
            }),
          ),
          url: Type.Optional(Type.String()),
          'unknown-format': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          stock: Type.Optional(Type.String()),
          'description (markdown)': Type.Optional(
            Type.String({
              description:
                'This is a string with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          title: Type.Optional(Type.String()),
          required: Type.String({ description: 'This string should be required.' }),
          default: Type.Optional(
            Type.String({
              description: 'This string has a `default` of `default value`.',
              default: 'default value',
            }),
          ),
          'default (null)': Type.Optional(
            Type.String({ description: 'This string has a `default` of `null`.' }),
          ),
          'default (required)': Type.Optional(
            Type.String({
              description: 'This string has a `default` of `default value` and is required.',
              default: 'default value',
            }),
          ),
          nullable: Type.Optional(
            Type.Union([
              Type.String({ description: 'This string has is `nullable`.' }),
              Type.Null(),
            ]),
          ),
          enum: Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')]),
          ),
          'enum (with default)': Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              description: 'This enum has a `default` of `available`.',
              default: 'available',
            }),
          ),
          'enum (with default and required)': Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              description: 'This enum has a `default` of `available` and is required.',
              default: 'available',
            }),
          ),
          'enum (with empty option)': Type.Optional(
            Type.Union(
              [
                Type.Literal(''),
                Type.Literal('available'),
                Type.Literal('pending'),
                Type.Literal('sold'),
              ],
              {
                description:
                  'This enum has a an empty string (`""`) as one of its available options.',
              },
            ),
          ),
          'enum (with empty option and empty default)': Type.Optional(
            Type.Literal('', {
              description:
                'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
              default: '',
            }),
          ),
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
    validator('json', toStandardSchemaV1(Type.String())),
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
    validator('json', toStandardSchemaV1(Type.String())),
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
      toStandardSchemaV1(
        Type.Object({
          'integer (format: int8)': Type.Optional(Type.Integer()),
          'integer (format: uint8)': Type.Optional(Type.Integer()),
          'integer (format: int16)': Type.Optional(Type.Integer()),
          'integer (format: uint16)': Type.Optional(Type.Integer()),
          'integer (format: int32)': Type.Optional(Type.Integer()),
          'integer (format: int32, multipleOf: 2)': Type.Optional(
            Type.Integer({
              multipleOf: 2,
              description:
                'This `integer` input has `multipleOf: 2` set on itself to control the increment/decrement value set.',
            }),
          ),
          'integer (format: uint32)': Type.Optional(Type.Integer()),
          'integer (format: int64)': Type.Optional(Type.Integer()),
          'integer (format: uint64)': Type.Optional(Type.Integer()),
          'number (format: float)': Type.Optional(Type.Number()),
          'number (format: double)': Type.Optional(Type.Number()),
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
      toStandardSchemaV1(
        Type.Object({
          'integer (stock)': Type.Optional(Type.Integer()),
          'integer (markdown description)': Type.Optional(
            Type.Integer({
              description:
                'This is an `integer` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          'integer (title)': Type.Optional(Type.Integer()),
          'integer (required)': Type.Integer({ description: 'This integer should be required.' }),
          'integer (default)': Type.Optional(
            Type.Integer({ description: 'This integer has a `default` of `1234`.', default: 1234 }),
          ),
          'integer (default null)': Type.Optional(
            Type.Integer({ description: 'This integer has a `default` of `null`.' }),
          ),
          'integer (default, required)': Type.Optional(
            Type.Integer({
              description: 'This integer has a `default` of `1234` and is required.',
              default: 1234,
            }),
          ),
          'integer (nullable)': Type.Optional(
            Type.Union([Type.Integer({ description: 'This integer is `nullable`.' }), Type.Null()]),
          ),
          'integer (minimum / maximum)': Type.Optional(
            Type.Integer({
              minimum: 100,
              maximum: 999,
              description: 'This integer has a `minimum` of `100` and `maximum` of `999`.',
            }),
          ),
          'number (stock)': Type.Optional(Type.Number()),
          'number (markdown description)': Type.Optional(
            Type.Number({
              description:
                'This is a `number` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          'number (title)': Type.Optional(Type.Number()),
          'number (required)': Type.Number({ description: 'This number should be required.' }),
          'number (default)': Type.Optional(
            Type.Number({ description: 'This number has a `default` of `12.34`.', default: 12.34 }),
          ),
          'number (default, required)': Type.Optional(
            Type.Number({
              description: 'This number has a `default` of `12.34` and is required.',
              default: 12.34,
            }),
          ),
          'number (default null)': Type.Optional(
            Type.Number({ description: 'This number has a `default` of `null`.' }),
          ),
          'number (nullable)': Type.Optional(
            Type.Union([Type.Number({ description: 'This number is `nullable`..' }), Type.Null()]),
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
    validator('json', toStandardSchemaV1(Type.Integer())),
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
      toStandardSchemaV1(
        Type.Object({
          stock: Type.Optional(Type.Boolean()),
          'description (markdown)': Type.Optional(
            Type.Boolean({
              description:
                'This is a `boolean` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          title: Type.Optional(Type.Boolean()),
          required: Type.Boolean({ description: 'This boolean should be required.' }),
          default: Type.Optional(
            Type.Boolean({
              description: 'This boolean has a `default` of `false`.',
              default: false,
            }),
          ),
          'default (required)': Type.Optional(
            Type.Boolean({
              description: 'This boolean has a `default` of `false`.',
              default: false,
            }),
          ),
          'inferred from enum': Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], {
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
    validator('json', toStandardSchemaV1(Type.Boolean())),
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
      toStandardSchemaV1(
        Type.Object({
          stock: Type.Optional(Type.Array(Type.Any())),
          'with markdown description': Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'This is an `array` with a **markdown** description: [link](ref:action-object)',
            }),
          ),
          'with title': Type.Optional(Type.Array(Type.Any())),
          'array<any>': Type.Optional(Type.Array(Type.Any())),
          'array<any> (but no `items` property)': Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'Techncally this is a malformed schema, but we support it (for legacy reasons) and repair it to have `items: {}` when we generate JSON Schema for the form.\n\nThough its supported, not all OpenAPI validators allow it though so our support may regress at some point in the future.',
            }),
          ),
          'array<string>': Type.Optional(Type.Array(Type.String())),
          'array<string> (with overall `null` default)': Type.Optional(Type.Array(Type.String())),
          'array<string> (loaded via a $ref)': Type.Optional(Type.Array(StringEnumSchema)),
          'array<integer>': Type.Optional(Type.Array(Type.Integer())),
          'array<number>': Type.Optional(Type.Array(Type.Number())),
          'array<boolean>': Type.Optional(Type.Array(Type.Boolean())),
          'array<object>': Type.Optional(
            Type.Array(
              Type.Object({
                string: Type.Optional(Type.String()),
                integer: Type.Optional(Type.Integer()),
                number: Type.Optional(Type.Number()),
                boolean: Type.Optional(Type.Boolean()),
              }),
            ),
          ),
          'array<object> (additionalProperties)': Type.Optional(Type.Array(Type.Any())),
          'array<array<object>>': Type.Optional(
            Type.Array(Type.Array(Type.Object({ string: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            string: Type.Optional(Type.String()),
            integer: Type.Optional(Type.Integer()),
            number: Type.Optional(Type.Number()),
            boolean: Type.Optional(Type.Boolean()),
            array: Type.Optional(Type.Array(Type.Any())),
            object: Type.Optional(Type.Any()),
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
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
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
      toStandardSchemaV1(
        Type.Object({
          object: Type.Optional(
            Type.Object({
              string: Type.Optional(Type.String()),
              integer: Type.Optional(Type.Integer()),
              number: Type.Optional(Type.Number()),
              object: Type.Optional(Type.Object({ string: Type.Optional(Type.String()) })),
              array: Type.Optional(Type.Array(Type.String())),
            }),
          ),
          'object (with `title`)': Type.Optional(
            Type.Object({
              string: Type.Optional(Type.String()),
              integer: Type.Optional(Type.Integer()),
              number: Type.Optional(Type.Number()),
              object: Type.Optional(Type.Object({ string: Type.Optional(Type.String()) })),
              array: Type.Optional(Type.Array(Type.String())),
            }),
          ),
          'object (without an explicit `type`)': Type.Optional(
            Type.Object(
              {
                property1: Type.Optional(Type.Integer()),
                property2: Type.Optional(Type.Integer()),
              },
              {
                description:
                  'Though this object is missing an explicit `type: object` property it should still be recognized as an object because it has `properties`.',
              },
            ),
          ),
          'object (additionalProperties)': Type.Optional(Type.Any()),
          'object (without `properties`)': Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Because this object is missing a `properties` declaration we should treat it as if `additionalProperties: true` were present on it so the enduser can still use it with the form.',
              },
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
    validator('json', toStandardSchemaV1(Type.Object({ stock: Type.Optional(Type.Null()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          'string and number': Type.Optional(
            Type.String({ description: 'This can be either a `string` or a `number`.' }),
          ),
          'string and boolean': Type.Optional(
            Type.String({ description: 'This can be either a `string` or a `boolean`.' }),
          ),
          'string and null': Type.Optional(
            Type.Union([
              Type.String({ description: 'This can be either a `string` or `null`.' }),
              Type.Null(),
            ]),
          ),
          'boolean and null': Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'This can be either a `boolean` or `null`.' }),
              Type.Null(),
            ]),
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
    validator('json', toStandardSchemaV1(Type.Object({ circular: Type.Optional(CircularSchema) }))),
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
    validator('json', toStandardSchemaV1(CircularSchema)),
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
    validator('json', toStandardSchemaV1(Type.Object({ RAW_BODY: Type.Optional(Type.String()) }))),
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
    validator('json', toStandardSchemaV1(Type.Object({ RAW_BODY: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          'missing type': Type.Optional(
            Type.Any({
              description:
                'Though this request body property is missing a `type` declaration we should stil render a `string` input box so that the user can interact with it.',
              default: 'default value',
            }),
          ),
          'missing type (on completely empty schema)': Type.Optional(Type.Any()),
          'implicit array': Type.Optional(
            Type.Any({
              description:
                "This array property is missing an explicit `type: array` but since it has an `items` declaration we're implicitly treating it as an array.",
            }),
          ),
          'implicit object': Type.Optional(
            Type.Object(
              { name: Type.Optional(Type.String({ default: 'buster' })) },
              {
                description:
                  "This object property is missing an explicit `type: object` but since it has an `properties` declaration we're implicitly treating it as an object.",
              },
            ),
          ),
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
    validator('json', toStandardSchemaV1(Type.Intersect([Type.String(), Type.Integer()]))),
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
      toStandardSchemaV1(
        Type.Object({
          incompatible: Type.Optional(
            Type.Intersect([Type.String(), Type.Integer()], {
              description:
                "This property consists of an `allOf` of a `string` and an `integer` schema. Since these two schemas are incompatible and we're unable to merge them per the `allOf` rules, we instead eliminate the `allOf` and render out a `string` instead.\n\nThis is obviously less than ideal but it assures that the user can still interact with the property.",
            }),
          ),
          compatible: Type.Optional(
            Type.Intersect(
              [
                Type.Object({ name: Type.Optional(Type.String()) }),
                Type.Object({ name: Type.Optional(Type.Any({ examples: ['buster'] })) }),
              ],
              {
                description:
                  'Unlike the `incompatible` property above this `allOf` consists of two objects that **can** be merged.',
              },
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
      toStandardSchemaV1(
        Type.Intersect([Type.String(), Type.Integer()], { description: 'I am a description' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
