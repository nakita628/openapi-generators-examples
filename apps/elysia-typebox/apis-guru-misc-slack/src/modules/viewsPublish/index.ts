import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ViewsPublishModel } from './model'

export const viewsPublish = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/views.publish', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ViewsPublishModel.views_publishQuery,
    headers: ViewsPublishModel.views_publishHeaders,
    response: {
      200: ViewsPublishModel.views_publishResponse200,
      default: ViewsPublishModel.views_publishResponsedefault,
    },
    detail: {
      tags: ['views'],
      description: 'Publish a static view for a User.',
      operationId: 'views_publish',
      security: [{ slackAuth: ['none'] }],
    },
  })
