import { Elysia } from 'elysia'
import {
  CloseTunnelRequestSchema,
  CloseTunnelResponseSchema,
  DeleteFlagSchema,
  ResourceNotFoundExceptionSchema,
  TunnelIdSchema,
} from '../../components/schemas'
import { XAmzTargetIotsecuredtunnelingClosetunnelModel } from './model'

export const xAmzTargetIotsecuredtunnelingClosetunnel = new Elysia()
  .model({
    CloseTunnelRequest: CloseTunnelRequestSchema,
    CloseTunnelResponse: CloseTunnelResponseSchema,
    DeleteFlag: DeleteFlagSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TunnelId: TunnelIdSchema,
  })
  .post('/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotsecuredtunnelingClosetunnelModel.CloseTunnelHeaders,
    body: 'CloseTunnelRequest',
    response: { 200: 'CloseTunnelResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Closes a tunnel identified by the unique tunnel id. When a <code>CloseTunnel</code> request is received, we close the WebSocket connections between the client and proxy server so no data can be transmitted.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CloseTunnel</a> action.</p>',
      operationId: 'CloseTunnel',
    },
  })
