import { Elysia, t } from 'elysia'
import { TestListWidgetResponseSchema } from '../../components/schemas'
import { PublicModel } from './model'

export const publicModule = new Elysia()
  .model({ TestListWidgetResponse: TestListWidgetResponseSchema })
  .get('/public/api/versioning/test/2026-09/widgets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TestListWidgetResponse', default: t.Void() },
    detail: { tags: ['Basic'], operationId: 'get-/public/api/versioning/test/2026-09/widgets' },
  })
  .post('/public/api/versioning/test/2026-09/widgets', ({ body }) => { throw new Error('Not implemented') }, {
    body: PublicModel.postPublicApiVersioningTest202609WidgetsBody,
    response: {
      200: PublicModel.postPublicApiVersioningTest202609WidgetsResponse200,
      default: t.Void(),
    },
    detail: { tags: ['Basic'], operationId: 'post-/public/api/versioning/test/2026-09/widgets' },
  })
  .get('/public/api/versioning/test/2026-09/widgets/:widgetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.getPublicApiVersioningTest202609WidgetsWidgetIdParams,
    response: {
      200: PublicModel.getPublicApiVersioningTest202609WidgetsWidgetIdResponse200,
      default: t.Void(),
    },
    detail: {
      tags: ['Basic'],
      operationId: 'get-/public/api/versioning/test/2026-09/widgets/{widgetId}',
    },
  })
  .put('/public/api/versioning/test/2026-09/widgets/:widgetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.putPublicApiVersioningTest202609WidgetsWidgetIdParams,
    body: PublicModel.putPublicApiVersioningTest202609WidgetsWidgetIdBody,
    response: {
      200: PublicModel.putPublicApiVersioningTest202609WidgetsWidgetIdResponse200,
      default: t.Void(),
    },
    detail: {
      tags: ['Basic'],
      operationId: 'put-/public/api/versioning/test/2026-09/widgets/{widgetId}',
    },
  })
  .delete('/public/api/versioning/test/2026-09/widgets/:widgetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.deletePublicApiVersioningTest202609WidgetsWidgetIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      operationId: 'delete-/public/api/versioning/test/2026-09/widgets/{widgetId}',
    },
  })
