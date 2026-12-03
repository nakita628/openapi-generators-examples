import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PetSchema, PetsSchema } from '../components'

export const requestBodyPrimitiveExampleHandler = new Hono()
  .put(
    '/requestBody-primitive-example',
    describeRoute({
      tags: ['Multiple examples'],
      summary: 'Stringified JSON arrays in an `examples` value',
      description:
        'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing a stringified JSON array.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PetsSchema)),
              examples: {
                cat: {
                  summary: 'An example of a cat',
                  value: '[\n  {\n    "name": "Fluffy",\n    "petType": "Cat"\n  }\n]',
                },
                dog: {
                  summary: 'An example of a dog',
                  value: '[\n  {\n    "name": "Buster",\n    "petType": "Dog"\n  }\n]',
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PetsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requestBody-primitive-example',
    describeRoute({
      tags: ['Single example'],
      summary: 'Primitive `example`',
      description:
        'This operation has a `requestBody` with separately maintained **primitive** example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
              example: 'column1,column2,column3,column4',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requestBody-primitive-example',
    describeRoute({
      tags: ['Multiple examples'],
      summary: 'Stringified JSON object in an `examples` value',
      description:
        'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing stringified JSON object.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PetSchema)),
              examples: {
                cat: {
                  summary: 'An example of a cat',
                  value: '{\n  "name": "Fluffy",\n  "petType": "Cat"\n}',
                },
                dog: {
                  summary: 'An example of a dog',
                  value: '{\n  "name": "Buster",\n  "petType": "Dog"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
