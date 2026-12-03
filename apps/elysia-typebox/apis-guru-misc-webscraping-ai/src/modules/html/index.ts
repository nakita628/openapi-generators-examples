import { Elysia, t } from 'elysia'
import { ErrorSchema, PageErrorSchema } from '../../components/schemas'
import { HtmlModel } from './model'

export const html = new Elysia()
  .model({ Error: ErrorSchema, PageError: PageErrorSchema })
  .get('/html', ({ query }) => { throw new Error('Not implemented') }, {
    query: HtmlModel.getHTMLQuery,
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
      tags: ['HTML'],
      summary: 'Page HTML by URL',
      description: 'Returns just HTML on success, JSON on error',
      operationId: 'getHTML',
    },
  })
