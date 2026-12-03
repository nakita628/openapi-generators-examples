import { Elysia } from 'elysia'
import {
  ConnectionStateSchema,
  ConnectionStatusSchema,
  DateTypeSchema,
  DescribeTunnelRequestSchema,
  DescribeTunnelResponseSchema,
  DescriptionSchema,
  DestinationConfigSchema,
  ResourceNotFoundExceptionSchema,
  ServiceSchema,
  ServiceListSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThingNameSchema,
  TimeoutConfigSchema,
  TimeoutInMinSchema,
  TunnelSchema,
  TunnelArnSchema,
  TunnelIdSchema,
  TunnelStatusSchema,
} from '../../components/schemas'
import { XAmzTargetIotsecuredtunnelingDescribetunnelModel } from './model'

export const xAmzTargetIotsecuredtunnelingDescribetunnel = new Elysia()
  .model({
    ConnectionState: ConnectionStateSchema,
    ConnectionStatus: ConnectionStatusSchema,
    DateType: DateTypeSchema,
    DescribeTunnelRequest: DescribeTunnelRequestSchema,
    DescribeTunnelResponse: DescribeTunnelResponseSchema,
    Description: DescriptionSchema,
    DestinationConfig: DestinationConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Service: ServiceSchema,
    ServiceList: ServiceListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThingName: ThingNameSchema,
    TimeoutConfig: TimeoutConfigSchema,
    TimeoutInMin: TimeoutInMinSchema,
    Tunnel: TunnelSchema,
    TunnelArn: TunnelArnSchema,
    TunnelId: TunnelIdSchema,
    TunnelStatus: TunnelStatusSchema,
  })
  .post('/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotsecuredtunnelingDescribetunnelModel.DescribeTunnelHeaders,
    body: 'DescribeTunnelRequest',
    response: { 200: 'DescribeTunnelResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Gets information about a tunnel identified by the unique tunnel id.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeTunnel</a> action.</p>',
      operationId: 'DescribeTunnel',
    },
  })
