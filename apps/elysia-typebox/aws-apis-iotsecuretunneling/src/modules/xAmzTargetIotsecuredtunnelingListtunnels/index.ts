import { Elysia } from 'elysia'
import {
  DateTypeSchema,
  DescriptionSchema,
  ListTunnelsRequestSchema,
  ListTunnelsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ThingNameSchema,
  TunnelArnSchema,
  TunnelIdSchema,
  TunnelStatusSchema,
  TunnelSummarySchema,
  TunnelSummaryListSchema,
} from '../../components/schemas'
import { XAmzTargetIotsecuredtunnelingListtunnelsModel } from './model'

export const xAmzTargetIotsecuredtunnelingListtunnels = new Elysia()
  .model({
    DateType: DateTypeSchema,
    Description: DescriptionSchema,
    ListTunnelsRequest: ListTunnelsRequestSchema,
    ListTunnelsResponse: ListTunnelsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ThingName: ThingNameSchema,
    TunnelArn: TunnelArnSchema,
    TunnelId: TunnelIdSchema,
    TunnelStatus: TunnelStatusSchema,
    TunnelSummary: TunnelSummarySchema,
    TunnelSummaryList: TunnelSummaryListSchema,
  })
  .post('/#X-Amz-Target=IoTSecuredTunneling.ListTunnels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetIotsecuredtunnelingListtunnelsModel.ListTunnelsQuery,
    headers: XAmzTargetIotsecuredtunnelingListtunnelsModel.ListTunnelsHeaders,
    body: 'ListTunnelsRequest',
    response: { 200: 'ListTunnelsResponse' },
    detail: {
      tags: [],
      description:
        '<p>List all tunnels for an Amazon Web Services account. Tunnels are listed by creation time in descending order, newer tunnels will be listed before older tunnels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTunnels</a> action.</p>',
      operationId: 'ListTunnels',
    },
  })
