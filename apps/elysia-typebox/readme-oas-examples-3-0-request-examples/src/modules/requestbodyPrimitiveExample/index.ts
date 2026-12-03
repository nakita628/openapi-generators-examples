import { Elysia } from 'elysia'
import { PetSchema, PetsSchema } from '../../components/schemas'
import { RequestbodyPrimitiveExampleModel } from './model'

export const requestbodyPrimitiveExample = new Elysia()
  .model({ Pet: PetSchema, Pets: PetsSchema })
  .put('/requestBody-primitive-example', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pets',
    response: { 200: 'Pets' },
    detail: {
      tags: ['Multiple examples'],
      summary: 'Stringified JSON arrays in an `examples` value',
      description:
        'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing a stringified JSON array.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'putRequestBodyPrimitiveExample',
    },
  })
  .post('/requestBody-primitive-example', ({ body }) => { throw new Error('Not implemented') }, {
    body: RequestbodyPrimitiveExampleModel.postRequestBodyPrimitiveExampleBody,
    response: { 200: RequestbodyPrimitiveExampleModel.postRequestBodyPrimitiveExampleResponse200 },
    detail: {
      tags: ['Single example'],
      summary: 'Primitive `example`',
      description:
        'This operation has a `requestBody` with separately maintained **primitive** example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'postRequestBodyPrimitiveExample',
    },
  })
  .patch('/requestBody-primitive-example', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pet',
    response: { 200: 'Pet' },
    detail: {
      tags: ['Multiple examples'],
      summary: 'Stringified JSON object in an `examples` value',
      description:
        'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing stringified JSON object.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'patchRequestBodyPrimitiveExample',
    },
  })
