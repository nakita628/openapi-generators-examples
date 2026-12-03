import { Elysia } from 'elysia'
import { ErrorSchema, PageErrorSchema, SelectedAreasSchema } from '../../components/schemas'
import { SelectedMultipleModel } from './model'

export const selectedMultiple = new Elysia()
  .model({ Error: ErrorSchema, PageError: PageErrorSchema, SelectedAreas: SelectedAreasSchema })
  .get('/selected-multiple', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelectedMultipleModel.getSelectedMultipleQuery,
    response: {
      200: 'SelectedAreas',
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
      summary: 'HTML of multiple page areas by URL and CSS selectors',
      description: 'Always returns JSON',
      operationId: 'getSelectedMultiple',
    },
  })
