import { Elysia, t } from 'elysia'
import { OperationModel } from './model'

export const operation = new Elysia().post('/operation', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Operation'],
    summary: 'Operation-level servers + variables',
    description:
      'Support and handling of servers and server variables set at the operation level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Operation Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operationObject)\n\n* [3.1.0 Operation Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#operationObject)',
    operationId: 'postOperation',
  },
})
