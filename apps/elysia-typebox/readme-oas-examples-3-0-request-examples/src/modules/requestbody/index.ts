import { Elysia, t } from 'elysia'
import { UserSchema } from '../../components/schemas'
import { RequestbodyModel } from './model'

export const requestbody = new Elysia()
  .model({ User: UserSchema })
  .put('/requestBody', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['Single example'],
      summary: '`$ref` within `example`',
      description:
        'This operation has a `requestBody` with separately maintained example within a `$ref` in a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'putRequestBody',
    },
  })
  .post('/requestBody', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 200: 'User', 400: t.Void(), default: 'User' },
    detail: {
      tags: ['Multiple examples'],
      summary: 'Within `examples` (body)',
      description:
        'This operation has a `requestBody` with separately maintained examples within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'postRequestBody',
    },
  })
  .patch('/requestBody', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['Single example'],
      summary: 'Within `example`',
      description:
        'This operation has a `requestBody` with separately maintained example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'patchRequestBody',
    },
  })
