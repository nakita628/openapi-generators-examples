import { Elysia } from 'elysia'
import {
  ClientAccessTokenSchema,
  DescriptionSchema,
  DestinationConfigSchema,
  LimitExceededExceptionSchema,
  OpenTunnelRequestSchema,
  OpenTunnelResponseSchema,
  ServiceSchema,
  ServiceListSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThingNameSchema,
  TimeoutConfigSchema,
  TimeoutInMinSchema,
  TunnelArnSchema,
  TunnelIdSchema,
} from '../../components/schemas'
import { XAmzTargetIotsecuredtunnelingOpentunnelModel } from './model'

export const xAmzTargetIotsecuredtunnelingOpentunnel = new Elysia()
  .model({
    ClientAccessToken: ClientAccessTokenSchema,
    Description: DescriptionSchema,
    DestinationConfig: DestinationConfigSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OpenTunnelRequest: OpenTunnelRequestSchema,
    OpenTunnelResponse: OpenTunnelResponseSchema,
    Service: ServiceSchema,
    ServiceList: ServiceListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThingName: ThingNameSchema,
    TimeoutConfig: TimeoutConfigSchema,
    TimeoutInMin: TimeoutInMinSchema,
    TunnelArn: TunnelArnSchema,
    TunnelId: TunnelIdSchema,
  })
  .post('/#X-Amz-Target=IoTSecuredTunneling.OpenTunnel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotsecuredtunnelingOpentunnelModel.OpenTunnelHeaders,
    body: 'OpenTunnelRequest',
    response: { 200: 'OpenTunnelResponse', 480: 'LimitExceededException' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new tunnel, and returns two client access tokens for clients to use to connect to the IoT Secure Tunneling proxy server.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">OpenTunnel</a> action.</p>',
      operationId: 'OpenTunnel',
    },
  })
