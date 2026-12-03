import { Elysia, t } from 'elysia'
import { ErrorSchema, PageErrorSchema } from '../../components/schemas'
import { SelectedModel } from './model'

export const selected = new Elysia()
  .model({ Error: ErrorSchema, PageError: PageErrorSchema })
  .get('/selected', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelectedModel.getSelectedQuery,
    response: {
      200: t.Void(),
      400: 'Error',
      402: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
      502: 'PageError',
      504: 'Error',
    },
    detail: {
      tags: ['Selected HTML'],
      summary: 'HTML of a selected page area by URL and CSS selector',
      description: 'Returns just HTML on success, JSON on error',
      operationId: 'getSelected',
    },
  })
