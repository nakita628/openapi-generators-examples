import { Elysia, t } from 'elysia'
import { ErrorsModel } from './model'

export const errors = new Elysia().get('/errors', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Errors'],
    summary: 'Get errors',
    description: 'Returns with all of the error page types for this project',
    operationId: 'getErrors',
    security: [{ apiKey: [] }],
  },
})
