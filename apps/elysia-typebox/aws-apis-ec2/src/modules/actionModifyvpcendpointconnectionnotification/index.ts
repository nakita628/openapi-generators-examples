import { Elysia, t } from 'elysia'
import { ActionModifyvpcendpointconnectionnotificationModel } from './model'

export const actionModifyvpcendpointconnectionnotification = new Elysia()
  .get('/#Action=ModifyVpcEndpointConnectionNotification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointconnectionnotificationModel.GET_ModifyVpcEndpointConnectionNotificationQuery,
    headers:
      ActionModifyvpcendpointconnectionnotificationModel.GET_ModifyVpcEndpointConnectionNotificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
      operationId: 'GET_ModifyVpcEndpointConnectionNotification',
    },
  })
  .post('/#Action=ModifyVpcEndpointConnectionNotification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointconnectionnotificationModel.POST_ModifyVpcEndpointConnectionNotificationQuery,
    headers:
      ActionModifyvpcendpointconnectionnotificationModel.POST_ModifyVpcEndpointConnectionNotificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
      operationId: 'POST_ModifyVpcEndpointConnectionNotification',
    },
  })
