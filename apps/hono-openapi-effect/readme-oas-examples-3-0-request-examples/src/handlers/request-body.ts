import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const requestBodyHandler = new Hono()
  .put(
    '/requestBody',
    describeRoute({
      tags: ['Single example'],
      summary: '`$ref` within `example`',
      description:
        'This operation has a `requestBody` with separately maintained example within a `$ref` in a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              example: { $ref: '#/components/examples/user/value' },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requestBody',
    describeRoute({
      tags: ['Multiple examples'],
      summary: 'Within `examples` (body)',
      description:
        'This operation has a `requestBody` with separately maintained examples within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              examples: {
                userRegistration: {
                  summary: 'example summary (response)',
                  description: 'a lengthier example description (response)',
                  value: {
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
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requestBody',
    describeRoute({
      tags: ['Single example'],
      summary: 'Within `example`',
      description:
        'This operation has a `requestBody` with separately maintained example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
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
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
