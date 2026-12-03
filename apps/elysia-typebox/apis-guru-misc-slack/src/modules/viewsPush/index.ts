import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ViewsPushModel } from './model'

export const viewsPush = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/views.push', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ViewsPushModel.views_pushQuery,
    headers: ViewsPushModel.views_pushHeaders,
    response: {
      200: ViewsPushModel.views_pushResponse200,
      default: ViewsPushModel.views_pushResponsedefault,
    },
    detail: {
      tags: ['views'],
      description: 'Push a view onto the stack of a root view.',
      operationId: 'views_push',
      security: [{ slackAuth: ['none'] }],
    },
  })
