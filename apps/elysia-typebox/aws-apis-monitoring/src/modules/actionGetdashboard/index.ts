import { Elysia, t } from 'elysia'
import { ActionGetdashboardModel } from './model'

export const actionGetdashboard = new Elysia()
  .get('/#Action=GetDashboard', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetdashboardModel.GET_GetDashboardQuery,
    headers: ActionGetdashboardModel.GET_GetDashboardHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>',
      operationId: 'GET_GetDashboard',
    },
  })
  .post('/#Action=GetDashboard', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetdashboardModel.POST_GetDashboardQuery,
    headers: ActionGetdashboardModel.POST_GetDashboardHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>',
      operationId: 'POST_GetDashboard',
    },
  })
