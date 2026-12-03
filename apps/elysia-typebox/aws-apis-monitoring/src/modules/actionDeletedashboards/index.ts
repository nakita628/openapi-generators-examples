import { Elysia, t } from 'elysia'
import { ActionDeletedashboardsModel } from './model'

export const actionDeletedashboards = new Elysia()
  .get('/#Action=DeleteDashboards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedashboardsModel.GET_DeleteDashboardsQuery,
    headers: ActionDeletedashboardsModel.GET_DeleteDashboardsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, no dashboards are deleted.',
      operationId: 'GET_DeleteDashboards',
    },
  })
  .post('/#Action=DeleteDashboards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedashboardsModel.POST_DeleteDashboardsQuery,
    headers: ActionDeletedashboardsModel.POST_DeleteDashboardsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, no dashboards are deleted.',
      operationId: 'POST_DeleteDashboards',
    },
  })
