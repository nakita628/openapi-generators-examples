import { Elysia, t } from 'elysia'
import { ComboModel } from './model'

export const combo = new Elysia().put('/combo', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Path'],
    summary: 'Path-common level and operation-level operation servers',
    description:
      'Support and handling of servers and server variables set at the path **and** operation level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Path Item Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#pathItemObject)\n\n* [3.1.0 Path Item Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#pathItemObject)',
    operationId: 'putCombo',
  },
})
