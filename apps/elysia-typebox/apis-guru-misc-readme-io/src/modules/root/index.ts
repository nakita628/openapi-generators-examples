import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Projects'],
    summary: 'Get metadata about the current project',
    description: 'Returns project data for API key',
    operationId: 'getProject',
    security: [{ apiKey: [] }],
  },
})
