import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcendpointconnectionnotificationsModel } from './model'

export const actionDescribevpcendpointconnectionnotifications = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcEndpointConnectionNotifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevpcendpointconnectionnotificationsModel.GET_DescribeVpcEndpointConnectionNotificationsQuery,
    headers:
      ActionDescribevpcendpointconnectionnotificationsModel.GET_DescribeVpcEndpointConnectionNotificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the connection notifications for VPC endpoints and VPC endpoint services.',
      operationId: 'GET_DescribeVpcEndpointConnectionNotifications',
    },
  })
  .post('/#Action=DescribeVpcEndpointConnectionNotifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevpcendpointconnectionnotificationsModel.POST_DescribeVpcEndpointConnectionNotificationsQuery,
    headers:
      ActionDescribevpcendpointconnectionnotificationsModel.POST_DescribeVpcEndpointConnectionNotificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the connection notifications for VPC endpoints and VPC endpoint services.',
      operationId: 'POST_DescribeVpcEndpointConnectionNotifications',
    },
  })
