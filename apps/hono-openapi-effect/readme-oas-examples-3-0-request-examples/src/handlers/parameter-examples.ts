import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const parameterExamplesHandler = new Hono()
  .get(
    '/parameterExamples/:param1/:param2',
    describeRoute({
      tags: ['Multiple examples'],
      summary: 'Within `examples` (parameters)',
      description:
        'This operation has several parameters with examples alongside separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              examples: {
                userRegistration: {
                  value: {
                    summary: 'example summary (response)',
                    description: 'a lengthier example description (response)',
                    id: 1234,
                    email: 'test+response@example.com',
                    name: 'Test user name (response)',
                  },
                },
                response: {
                  value: { id: 1234, email: 'test@example.com', name: 'Test user name' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Validation failed',
          content: {
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<?xml version="1.0" encoding="UTF-8"?><note><body>Invalid user!</body></note>',
                },
              },
            },
          },
        },
        default: {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              examples: {
                response: {
                  value: { id: 1234, email: 'test@example.com', name: 'Test user name' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameterExamples/:param1/:param2',
    describeRoute({
      tags: ['Single example'],
      summary: 'Within `example`',
      description:
        'This operation has a param example and `requestBody` with separately maintained example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              example: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/parameterExamples/:param1/:param2',
    describeRoute({
      tags: ['Multiple examples'],
      summary: 'Within `examples` (mixed)',
      description:
        'This operation has parameter and body examples alongside separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              examples: {
                userRegistration: {
                  value: {
                    summary: 'example summary (response)',
                    description: 'a lengthier example description (response)',
                    id: 1234,
                    email: 'test+response@example.com',
                    name: 'Test user name (response)',
                  },
                },
                response: {
                  value: { id: 1234, email: 'test@example.com', name: 'Test user name' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Validation failed',
          content: {
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<?xml version="1.0" encoding="UTF-8"?><note><body>Invalid user!</body></note>',
                },
              },
            },
          },
        },
        default: {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              examples: {
                response: {
                  value: { id: 1234, email: 'test@example.com', name: 'Test user name' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param3: Schema.optionalKey(Schema.String),
          param4: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ param5: Schema.String, param6: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
