import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ViewsOpenModel } from './model'

export const viewsOpen = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/views.open', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ViewsOpenModel.views_openQuery,
    headers: ViewsOpenModel.views_openHeaders,
    response: {
      200: ViewsOpenModel.views_openResponse200,
      default: ViewsOpenModel.views_openResponsedefault,
    },
    detail: {
      tags: ['views'],
      description: 'Open a view for a user.',
      operationId: 'views_open',
      security: [{ slackAuth: ['none'] }],
    },
  })
