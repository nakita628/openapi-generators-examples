import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
      toStandardSchemaV1(
        Type.Object({
          enum: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description: "A regular ol' enum",
            }),
          ),
          'enum *required': Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description: "A regular ol' enum",
          }),
          'enum (with default)': Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description: 'This enum has a `default` of `1`.',
              default: 1,
            }),
          ),
          'enum (with default) *required': Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'A required enum with a default (if a field is required it should probably always have a default, eh?)',
              default: 2,
            }),
          ),
          'enum (with example)': Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description: 'This enum has a `example` of `1`.',
              examples: [1],
            }),
          ),
          'enum (with example) *required': Type.Union(
            [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
            { description: 'This enum has a `example` of `1` and is required.', examples: [1] },
          ),
          'enum (with empty option)': Type.Optional(
            Type.Union([Type.Literal(''), Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description: 'This enum has an empty string (`""`) as one of its available options.',
            }),
          ),
          'enum (with duplicate options)': Type.Optional(
            Type.Union(
              [
                Type.Literal(''),
                Type.Literal(''),
                Type.Literal(0),
                Type.Literal(2),
                Type.Literal(2),
              ],
              {
                description:
                  'This enum has multiple duplicate options, they should get deduped in the UI',
              },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          enum: Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], {
              description: "A regular ol' enum",
            }),
          ),
          'enum *required': Type.Union([Type.Literal(true), Type.Literal(false)], {
            description: "A regular ol' enum",
          }),
          'enum (with default)': Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], {
              description: 'This enum has a `default` of `false`.',
              default: false,
            }),
          ),
          'enum (with default) *required': Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], {
              description:
                'A required enum with a default (if a field is required it should probably always have a default, eh?)',
              default: true,
            }),
          ),
          'enum (with example) *required': Type.Unknown(),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          enum: Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              description: "A regular ol' enum",
            }),
          ),
          'enum *required': Type.Union(
            [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
            { description: "A regular ol' enum" },
          ),
          'enum (with default)': Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              description: 'This enum has a `default` of `available`.',
              default: 'available',
            }),
          ),
          'enum (with default) *required': Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              description:
                'A required enum with a default (if a field is required it should probably always have a default, eh?)',
              default: 'available',
            }),
          ),
          'enum (with example)': Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              description: 'This enum has a `example` of `pending`.',
              examples: ['pending'],
            }),
          ),
          'enum (with example) *required': Type.Union(
            [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
            {
              description: 'This enum has a `example` of `pending` and is required.',
              examples: ['pending'],
            },
          ),
          'enum (with non-value example)': Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              description:
                "This enum has an example that isn't part of the enum, so the option does not get hidden",
              examples: ['Choose...'],
            }),
          ),
          'enum (with non-value example) *required': Type.Union(
            [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
            {
              description:
                "This enum has an example that isn't part of the enum, so the option does not get hidden",
              examples: ['Choose...'],
            },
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
                  'This enum has an empty string (`""`) as one of its available options.',
              },
            ),
          ),
          'enum (with duplicate options)': Type.Optional(
            Type.Union(
              [
                Type.Literal(''),
                Type.Literal(''),
                Type.Literal('available'),
                Type.Literal('available'),
              ],
              {
                description:
                  'This enum has multiple duplicate options, they should get deduped in the UI',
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
