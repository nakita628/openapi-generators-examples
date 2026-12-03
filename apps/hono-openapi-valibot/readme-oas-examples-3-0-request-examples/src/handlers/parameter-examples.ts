import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(UserSchema),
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
              schema: resolver(UserSchema),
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
    validator('param', v.object({ param1: v.string(), param2: v.string() })),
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
              schema: resolver(UserSchema),
              example: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
            },
          },
        },
      },
    }),
    validator('param', v.object({ param1: v.string(), param2: v.string() })),
    validator('json', UserSchema),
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
              schema: resolver(UserSchema),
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
              schema: resolver(UserSchema),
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
    validator('param', v.object({ param1: v.string(), param2: v.string() })),
    validator('query', v.partial(v.object({ param3: v.string(), param4: v.string() }))),
    validator('header', v.object({ param5: v.string(), param6: v.optional(v.string()) })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
