import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const anythingHandler = new Hono()
  .get(
    '/anything/strings',
    describeRoute({
      operationId: 'number_enumSupport',
      summary: 'Number enum support',
      description:
        'Support and handling of enums on `type: number` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Enums'],
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      type({
        'enum?': type('0 | 1 | 2').describe("A regular ol' enum"),
        'enum *required': type('0 | 1 | 2').describe("A regular ol' enum"),
        'enum (with default)?': type('0 | 1 | 2').describe('This enum has a `default` of `1`.'),
        'enum (with default) *required': type('0 | 1 | 2').describe(
          'A required enum with a default (if a field is required it should probably always have a default, eh?)',
        ),
        'enum (with example)?': type('0 | 1 | 2').describe('This enum has a `example` of `1`.'),
        'enum (with example) *required': type('0 | 1 | 2').describe(
          'This enum has a `example` of `1` and is required.',
        ),
        'enum (with empty option)?': type("'' | 0 | 1 | 2").describe(
          'This enum has an empty string (`""`) as one of its available options.',
        ),
        'enum (with duplicate options)?': type("'' | '' | 0 | 2 | 2").describe(
          'This enum has multiple duplicate options, they should get deduped in the UI',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/strings',
    describeRoute({
      operationId: 'boolean_enumSupport',
      summary: 'Boolean enum support',
      description:
        'Support and handling of enums on `type: boolean` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Enums'],
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      type({
        'enum?': type('true | false').describe("A regular ol' enum"),
        'enum *required': type('true | false').describe("A regular ol' enum"),
        'enum (with default)?': type('true | false').describe(
          'This enum has a `default` of `false`.',
        ),
        'enum (with default) *required': type('true | false').describe(
          'A required enum with a default (if a field is required it should probably always have a default, eh?)',
        ),
        'enum (with example) *required': 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/strings',
    describeRoute({
      operationId: 'string_enumSupport',
      summary: 'String enum support',
      description:
        'Support and handling of enums on `type: string` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      tags: ['Enums'],
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      type({
        'enum?': type("'available' | 'pending' | 'sold'").describe("A regular ol' enum"),
        'enum *required': type("'available' | 'pending' | 'sold'").describe("A regular ol' enum"),
        'enum (with default)?': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `default` of `available`.',
        ),
        'enum (with default) *required': type("'available' | 'pending' | 'sold'").describe(
          'A required enum with a default (if a field is required it should probably always have a default, eh?)',
        ),
        'enum (with example)?': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `example` of `pending`.',
        ),
        'enum (with example) *required': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `example` of `pending` and is required.',
        ),
        'enum (with non-value example)?': type("'available' | 'pending' | 'sold'").describe(
          "This enum has an example that isn't part of the enum, so the option does not get hidden",
        ),
        'enum (with non-value example) *required': type(
          "'available' | 'pending' | 'sold'",
        ).describe(
          "This enum has an example that isn't part of the enum, so the option does not get hidden",
        ),
        'enum (with empty option)?': type("'' | 'available' | 'pending' | 'sold'").describe(
          'This enum has an empty string (`""`) as one of its available options.',
        ),
        'enum (with duplicate options)?': type("'' | '' | 'available' | 'available'").describe(
          'This enum has multiple duplicate options, they should get deduped in the UI',
        ),
        'enum (with empty option and empty default)?': type("''").describe(
          'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
