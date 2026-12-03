import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .get('/anything/strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.number_enumSupportBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Enums'],
      summary: 'Number enum support',
      description:
        'Support and handling of enums on `type: number` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'number_enumSupport',
    },
  })
  .put('/anything/strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.boolean_enumSupportBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Enums'],
      summary: 'Boolean enum support',
      description:
        'Support and handling of enums on `type: boolean` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'boolean_enumSupport',
    },
  })
  .post('/anything/strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.string_enumSupportBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Enums'],
      summary: 'String enum support',
      description:
        'Support and handling of enums on `type: string` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'string_enumSupport',
    },
  })
