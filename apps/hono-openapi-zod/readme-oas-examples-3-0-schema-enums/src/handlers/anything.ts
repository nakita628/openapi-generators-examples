import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        enum: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({ description: "A regular ol' enum" })
          .exactOptional(),
        'enum *required': z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({ description: "A regular ol' enum" }),
        'enum (with default)': z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(1)
          .meta({ description: 'This enum has a `default` of `1`.' })
          .exactOptional(),
        'enum (with default) *required': z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              'A required enum with a default (if a field is required it should probably always have a default, eh?)',
          }),
        'enum (with example)': z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({ description: 'This enum has a `example` of `1`.', examples: [1] })
          .exactOptional(),
        'enum (with example) *required': z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({
            description: 'This enum has a `example` of `1` and is required.',
            examples: [1],
          }),
        'enum (with empty option)': z
          .union([z.literal(''), z.literal(0), z.literal(1), z.literal(2)])
          .meta({
            description: 'This enum has an empty string (`""`) as one of its available options.',
          })
          .exactOptional(),
        'enum (with duplicate options)': z
          .union([z.literal(''), z.literal(''), z.literal(0), z.literal(2), z.literal(2)])
          .meta({
            description:
              'This enum has multiple duplicate options, they should get deduped in the UI',
          })
          .exactOptional(),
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
      z
        .looseObject({
          enum: z
            .union([z.literal(true), z.literal(false)])
            .meta({ description: "A regular ol' enum" })
            .exactOptional(),
          'enum *required': z
            .union([z.literal(true), z.literal(false)])
            .meta({ description: "A regular ol' enum" }),
          'enum (with default)': z
            .union([z.literal(true), z.literal(false)])
            .default(false)
            .meta({ description: 'This enum has a `default` of `false`.' })
            .exactOptional(),
          'enum (with default) *required': z
            .union([z.literal(true), z.literal(false)])
            .default(true)
            .meta({
              description:
                'A required enum with a default (if a field is required it should probably always have a default, eh?)',
            }),
        })
        .refine((val) => ['enum (with example) *required'].every((key) => key in val)),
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
      z.object({
        enum: z
          .enum(['available', 'pending', 'sold'])
          .meta({ description: "A regular ol' enum" })
          .exactOptional(),
        'enum *required': z
          .enum(['available', 'pending', 'sold'])
          .meta({ description: "A regular ol' enum" }),
        'enum (with default)': z
          .enum(['available', 'pending', 'sold'])
          .default('available')
          .meta({ description: 'This enum has a `default` of `available`.' })
          .exactOptional(),
        'enum (with default) *required': z
          .enum(['available', 'pending', 'sold'])
          .default('available')
          .meta({
            description:
              'A required enum with a default (if a field is required it should probably always have a default, eh?)',
          }),
        'enum (with example)': z
          .enum(['available', 'pending', 'sold'])
          .meta({ description: 'This enum has a `example` of `pending`.', examples: ['pending'] })
          .exactOptional(),
        'enum (with example) *required': z
          .enum(['available', 'pending', 'sold'])
          .meta({
            description: 'This enum has a `example` of `pending` and is required.',
            examples: ['pending'],
          }),
        'enum (with non-value example)': z
          .enum(['available', 'pending', 'sold'])
          .meta({
            description:
              "This enum has an example that isn't part of the enum, so the option does not get hidden",
            examples: ['Choose...'],
          })
          .exactOptional(),
        'enum (with non-value example) *required': z
          .enum(['available', 'pending', 'sold'])
          .meta({
            description:
              "This enum has an example that isn't part of the enum, so the option does not get hidden",
            examples: ['Choose...'],
          }),
        'enum (with empty option)': z
          .enum(['', 'available', 'pending', 'sold'])
          .meta({
            description: 'This enum has an empty string (`""`) as one of its available options.',
          })
          .exactOptional(),
        'enum (with duplicate options)': z
          .enum(['', '', 'available', 'available'])
          .meta({
            description:
              'This enum has multiple duplicate options, they should get deduped in the UI',
          })
          .exactOptional(),
        'enum (with empty option and empty default)': z
          .literal('')
          .default('')
          .meta({
            description:
              'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
