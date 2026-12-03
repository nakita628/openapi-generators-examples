import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ViewsUpdateModel } from './model'

export const viewsUpdate = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/views.update', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ViewsUpdateModel.views_updateQuery,
    headers: ViewsUpdateModel.views_updateHeaders,
    response: {
      200: ViewsUpdateModel.views_updateResponse200,
      default: ViewsUpdateModel.views_updateResponsedefault,
    },
    detail: {
      tags: ['views'],
      description: 'Update an existing view.',
      operationId: 'views_update',
      security: [{ slackAuth: ['none'] }],
    },
  })
