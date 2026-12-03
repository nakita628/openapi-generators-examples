import { Elysia, t } from 'elysia'
import { BaseModelSchema, ProblemDetailSchema, ViewSchema } from '../../components/schemas'
import { ViewsModel } from './model'

export const views = new Elysia()
  .model({ BaseModel: BaseModelSchema, ProblemDetail: ProblemDetailSchema, View: ViewSchema })
  .get('/views/:view_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ViewsModel.views_id_getParams,
    response: { 200: 'View', 401: 'ProblemDetail', 403: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Views'],
      summary: 'Views: Get View',
      description: 'Get view meta data',
      operationId: 'views_id_get',
    },
  })
  .delete('/views/:view_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ViewsModel.views_id_deleteParams,
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Views'],
      summary: 'Views: Delete by Id',
      description: 'Remove a view and dependant data.',
      operationId: 'views_id_delete',
    },
  })
