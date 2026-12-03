import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(UserSchema)),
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
              schema: resolver(toStandardSchemaV1(UserSchema)),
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
      toStandardSchemaV1(Type.Object({ param1: Type.String(), param2: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(UserSchema)),
              example: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ param1: Type.String(), param2: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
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
              schema: resolver(toStandardSchemaV1(UserSchema)),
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
              schema: resolver(toStandardSchemaV1(UserSchema)),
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
      toStandardSchemaV1(Type.Object({ param1: Type.String(), param2: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ param3: Type.Optional(Type.String()), param4: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ param5: Type.String(), param6: Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
