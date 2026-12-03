import { Elysia, t } from 'elysia'
import { ActionListdashboardsModel } from './model'

export const actionListdashboards = new Elysia()
  .get('/#Action=ListDashboards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListdashboardsModel.GET_ListDashboardsQuery,
    headers: ActionListdashboardsModel.GET_ListDashboardsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the dashboards for your account. If you include <code>DashboardNamePrefix</code>, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. </p> <p> <code>ListDashboards</code> returns up to 1000 results on one page. If there are more than 1000 dashboards, you can call <code>ListDashboards</code> again and include the value you received for <code>NextToken</code> in the first call, to receive the next 1000 results.</p>',
      operationId: 'GET_ListDashboards',
    },
  })
  .post('/#Action=ListDashboards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListdashboardsModel.POST_ListDashboardsQuery,
    headers: ActionListdashboardsModel.POST_ListDashboardsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the dashboards for your account. If you include <code>DashboardNamePrefix</code>, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. </p> <p> <code>ListDashboards</code> returns up to 1000 results on one page. If there are more than 1000 dashboards, you can call <code>ListDashboards</code> again and include the value you received for <code>NextToken</code> in the first call, to receive the next 1000 results.</p>',
      operationId: 'POST_ListDashboards',
    },
  })
