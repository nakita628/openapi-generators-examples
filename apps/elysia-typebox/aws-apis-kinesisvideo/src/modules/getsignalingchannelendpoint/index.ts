import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelProtocolSchema,
  ChannelRoleSchema,
  ClientLimitExceededExceptionSchema,
  GetSignalingChannelEndpointOutputSchema,
  InvalidArgumentExceptionSchema,
  ListOfProtocolsSchema,
  ResourceEndpointSchema,
  ResourceEndpointListSchema,
  ResourceEndpointListItemSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { GetsignalingchannelendpointModel } from './model'

export const getsignalingchannelendpoint = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelProtocol: ChannelProtocolSchema,
    ChannelRole: ChannelRoleSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    GetSignalingChannelEndpointOutput: GetSignalingChannelEndpointOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListOfProtocols: ListOfProtocolsSchema,
    ResourceEndpoint: ResourceEndpointSchema,
    ResourceEndpointList: ResourceEndpointListSchema,
    ResourceEndpointListItem: ResourceEndpointListItemSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/getSignalingChannelEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetsignalingchannelendpointModel.GetSignalingChannelEndpointHeaders,
    body: GetsignalingchannelendpointModel.GetSignalingChannelEndpointBody,
    response: {
      200: 'GetSignalingChannelEndpointOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides an endpoint for the specified signaling channel to send and receive messages. This API uses the <code>SingleMasterChannelEndpointConfiguration</code> input parameter, which consists of the <code>Protocols</code> and <code>Role</code> properties.</p> <p> <code>Protocols</code> is used to determine the communication mechanism. For example, if you specify <code>WSS</code> as the protocol, this API produces a secure websocket endpoint. If you specify <code>HTTPS</code> as the protocol, this API generates an HTTPS endpoint. </p> <p> <code>Role</code> determines the messaging permissions. A <code>MASTER</code> role results in this API generating an endpoint that a client can use to communicate with any of the viewers on the channel. A <code>VIEWER</code> role results in this API generating an endpoint that a client can use to communicate only with a <code>MASTER</code>. </p>',
      operationId: 'GetSignalingChannelEndpoint',
    },
  })
