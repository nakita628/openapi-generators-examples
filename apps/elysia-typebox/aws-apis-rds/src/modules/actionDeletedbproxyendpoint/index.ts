import { Elysia, t } from 'elysia'
import { ActionDeletedbproxyendpointModel } from './model'

export const actionDeletedbproxyendpoint = new Elysia()
  .get('/#Action=DeleteDBProxyEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbproxyendpointModel.GET_DeleteDBProxyEndpointQuery,
    headers: ActionDeletedbproxyendpointModel.GET_DeleteDBProxyEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
      operationId: 'GET_DeleteDBProxyEndpoint',
    },
  })
  .post('/#Action=DeleteDBProxyEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbproxyendpointModel.POST_DeleteDBProxyEndpointQuery,
    headers: ActionDeletedbproxyendpointModel.POST_DeleteDBProxyEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
      operationId: 'POST_DeleteDBProxyEndpoint',
    },
  })
