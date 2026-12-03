import { Elysia, t } from 'elysia'
import { ActionDeletevpcendpointconnectionnotificationsModel } from './model'

export const actionDeletevpcendpointconnectionnotifications = new Elysia()
  .get('/#Action=DeleteVpcEndpointConnectionNotifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletevpcendpointconnectionnotificationsModel.GET_DeleteVpcEndpointConnectionNotificationsQuery,
    headers:
      ActionDeletevpcendpointconnectionnotificationsModel.GET_DeleteVpcEndpointConnectionNotificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified VPC endpoint connection notifications.',
      operationId: 'GET_DeleteVpcEndpointConnectionNotifications',
    },
  })
  .post('/#Action=DeleteVpcEndpointConnectionNotifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletevpcendpointconnectionnotificationsModel.POST_DeleteVpcEndpointConnectionNotificationsQuery,
    headers:
      ActionDeletevpcendpointconnectionnotificationsModel.POST_DeleteVpcEndpointConnectionNotificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified VPC endpoint connection notifications.',
      operationId: 'POST_DeleteVpcEndpointConnectionNotifications',
    },
  })
