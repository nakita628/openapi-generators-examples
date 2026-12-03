import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CIDRSchema,
  CIDRListSchema,
  ConnectionDetailsSchema,
  ConnectionIdSchema,
  GetConnectionResponseSchema,
  InternalServerExceptionSchema,
  NotFoundExceptionSchema,
  ServerEndpointSchema,
  StartConnectionResponseSchema,
  UnderlayIpAddressSchema,
  ValidationExceptionSchema,
  WireGuardPublicKeySchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CIDR: CIDRSchema,
    CIDRList: CIDRListSchema,
    ConnectionDetails: ConnectionDetailsSchema,
    ConnectionId: ConnectionIdSchema,
    GetConnectionResponse: GetConnectionResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServerEndpoint: ServerEndpointSchema,
    StartConnectionResponse: StartConnectionResponseSchema,
    UnderlayIpAddress: UnderlayIpAddressSchema,
    ValidationException: ValidationExceptionSchema,
    WireGuardPublicKey: WireGuardPublicKeySchema,
  })
  .get('/connections/:ConnectionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.GetConnectionParams,
    headers: ConnectionsModel.GetConnectionHeaders,
    response: {
      200: 'GetConnectionResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'NotFoundException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p> Amazon Web Services uses this action to install Outpost servers.</p> </note> <p> Gets information about the specified connection. </p> <p> Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/security-iam-awsmanpol.html"> Amazon Web Services managed policies for Amazon Web Services Outposts</a> and <a href="https://docs.aws.amazon.com/outposts/latest/userguide/logging-using-cloudtrail.html"> Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail</a> in the <i>Amazon Web Services Outposts User Guide</i>. </p>',
      operationId: 'GetConnection',
    },
  })
  .post('/connections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConnectionsModel.StartConnectionHeaders,
    body: ConnectionsModel.StartConnectionBody,
    response: {
      200: 'StartConnectionResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'NotFoundException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p> Amazon Web Services uses this action to install Outpost servers.</p> </note> <p> Starts the connection required for Outpost server installation. </p> <p> Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/security-iam-awsmanpol.html"> Amazon Web Services managed policies for Amazon Web Services Outposts</a> and <a href="https://docs.aws.amazon.com/outposts/latest/userguide/logging-using-cloudtrail.html"> Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail</a> in the <i>Amazon Web Services Outposts User Guide</i>. </p>',
      operationId: 'StartConnection',
    },
  })
