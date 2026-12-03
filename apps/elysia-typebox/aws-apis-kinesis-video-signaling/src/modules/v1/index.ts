import { Elysia } from 'elysia'
import {
  AnswerSchema,
  ClientLimitExceededExceptionSchema,
  GetIceServerConfigResponseSchema,
  IceServerSchema,
  IceServerListSchema,
  InvalidArgumentExceptionSchema,
  InvalidClientExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordSchema,
  ResourceNotFoundExceptionSchema,
  SendAlexaOfferToMasterResponseSchema,
  SessionExpiredExceptionSchema,
  TtlSchema,
  UriSchema,
  UrisSchema,
  UsernameSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Answer: AnswerSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    GetIceServerConfigResponse: GetIceServerConfigResponseSchema,
    IceServer: IceServerSchema,
    IceServerList: IceServerListSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidClientException: InvalidClientExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    Password: PasswordSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SendAlexaOfferToMasterResponse: SendAlexaOfferToMasterResponseSchema,
    SessionExpiredException: SessionExpiredExceptionSchema,
    Ttl: TtlSchema,
    Uri: UriSchema,
    Uris: UrisSchema,
    Username: UsernameSchema,
  })
  .post('/v1/get-ice-server-config', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.GetIceServerConfigHeaders,
    body: V1Model.GetIceServerConfigBody,
    response: {
      200: 'GetIceServerConfigResponse',
      480: 'InvalidClientException',
      481: 'SessionExpiredException',
      482: 'ClientLimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'InvalidArgumentException',
      485: 'NotAuthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the Interactive Connectivity Establishment (ICE) server configuration information, including URIs, username, and password which can be used to configure the WebRTC connection. The ICE component uses this configuration information to setup the WebRTC connection, including authenticating with the Traversal Using Relays around NAT (TURN) relay server. </p> <p>TURN is a protocol that is used to improve the connectivity of peer-to-peer applications. By providing a cloud-based relay service, TURN ensures that a connection can be established even when one or more peers are incapable of a direct peer-to-peer connection. For more information, see <a href="https://tools.ietf.org/html/draft-uberti-rtcweb-turn-rest-00">A REST API For Access To TURN Services</a>.</p> <p> You can invoke this API to establish a fallback mechanism in case either of the peers is unable to establish a direct peer-to-peer connection over a signaling channel. You must specify either a signaling channel ARN or the client ID in order to invoke this API.</p>',
      operationId: 'GetIceServerConfig',
    },
  })
  .post('/v1/send-alexa-offer-to-master', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.SendAlexaOfferToMasterHeaders,
    body: V1Model.SendAlexaOfferToMasterBody,
    response: {
      200: 'SendAlexaOfferToMasterResponse',
      480: 'ClientLimitExceededException',
      481: 'ResourceNotFoundException',
      482: 'InvalidArgumentException',
      483: 'NotAuthorizedException',
    },
    detail: {
      tags: [],
      description:
        'This API allows you to connect WebRTC-enabled devices with Alexa display devices. When invoked, it sends the Alexa Session Description Protocol (SDP) offer to the master peer. The offer is delivered as soon as the master is connected to the specified signaling channel. This API returns the SDP answer from the connected master. If the master is not connected to the signaling channel, redelivery requests are made until the message expires.',
      operationId: 'SendAlexaOfferToMaster',
    },
  })
