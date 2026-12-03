import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        enum: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1), v.literal(2)]),
            v.description("A regular ol' enum"),
          ),
        ),
        'enum *required': v.pipe(
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
          v.description("A regular ol' enum"),
        ),
        'enum (with default)': v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 1),
          v.description('This enum has a `default` of `1`.'),
        ),
        'enum (with default) *required': v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
          v.description(
            'A required enum with a default (if a field is required it should probably always have a default, eh?)',
          ),
        ),
        'enum (with example)': v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1), v.literal(2)]),
            v.description('This enum has a `example` of `1`.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        'enum (with example) *required': v.pipe(
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
          v.description('This enum has a `example` of `1` and is required.'),
          v.metadata({ examples: [1] }),
        ),
        'enum (with empty option)': v.optional(
          v.pipe(
            v.union([v.literal(''), v.literal(0), v.literal(1), v.literal(2)]),
            v.description('This enum has an empty string (`""`) as one of its available options.'),
          ),
        ),
        'enum (with duplicate options)': v.optional(
          v.pipe(
            v.union([v.literal(''), v.literal(''), v.literal(0), v.literal(2), v.literal(2)]),
            v.description(
              'This enum has multiple duplicate options, they should get deduped in the UI',
            ),
          ),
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
      v.pipe(
        v.looseObject({
          enum: v.optional(
            v.pipe(
              v.union([v.literal(true), v.literal(false)]),
              v.description("A regular ol' enum"),
            ),
          ),
          'enum *required': v.pipe(
            v.union([v.literal(true), v.literal(false)]),
            v.description("A regular ol' enum"),
          ),
          'enum (with default)': v.pipe(
            v.optional(v.union([v.literal(true), v.literal(false)]), false),
            v.description('This enum has a `default` of `false`.'),
          ),
          'enum (with default) *required': v.pipe(
            v.optional(v.union([v.literal(true), v.literal(false)]), true),
            v.description(
              'A required enum with a default (if a field is required it should probably always have a default, eh?)',
            ),
          ),
        }),
        v.check((input) => ['enum (with example) *required'].every((key) => key in input)),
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
      v.object({
        enum: v.optional(
          v.pipe(v.picklist(['available', 'pending', 'sold']), v.description("A regular ol' enum")),
        ),
        'enum *required': v.pipe(
          v.picklist(['available', 'pending', 'sold']),
          v.description("A regular ol' enum"),
        ),
        'enum (with default)': v.pipe(
          v.optional(v.picklist(['available', 'pending', 'sold']), 'available'),
          v.description('This enum has a `default` of `available`.'),
        ),
        'enum (with default) *required': v.pipe(
          v.optional(v.picklist(['available', 'pending', 'sold']), 'available'),
          v.description(
            'A required enum with a default (if a field is required it should probably always have a default, eh?)',
          ),
        ),
        'enum (with example)': v.optional(
          v.pipe(
            v.picklist(['available', 'pending', 'sold']),
            v.description('This enum has a `example` of `pending`.'),
            v.metadata({ examples: ['pending'] }),
          ),
        ),
        'enum (with example) *required': v.pipe(
          v.picklist(['available', 'pending', 'sold']),
          v.description('This enum has a `example` of `pending` and is required.'),
          v.metadata({ examples: ['pending'] }),
        ),
        'enum (with non-value example)': v.optional(
          v.pipe(
            v.picklist(['available', 'pending', 'sold']),
            v.description(
              "This enum has an example that isn't part of the enum, so the option does not get hidden",
            ),
            v.metadata({ examples: ['Choose...'] }),
          ),
        ),
        'enum (with non-value example) *required': v.pipe(
          v.picklist(['available', 'pending', 'sold']),
          v.description(
            "This enum has an example that isn't part of the enum, so the option does not get hidden",
          ),
          v.metadata({ examples: ['Choose...'] }),
        ),
        'enum (with empty option)': v.optional(
          v.pipe(
            v.picklist(['', 'available', 'pending', 'sold']),
            v.description('This enum has an empty string (`""`) as one of its available options.'),
          ),
        ),
        'enum (with duplicate options)': v.optional(
          v.pipe(
            v.picklist(['', '', 'available', 'available']),
            v.description(
              'This enum has multiple duplicate options, they should get deduped in the UI',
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
