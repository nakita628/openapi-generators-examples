import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  DescribeSessionsRequestSchema,
  DescribeSessionsResultSchema,
  IntegerSchema,
  InvalidParameterCombinationExceptionSchema,
  NetworkAccessConfigurationSchema,
  SessionSchema,
  SessionConnectionStateSchema,
  SessionListSchema,
  SessionStateSchema,
  StringSchema,
  TimestampSchema,
  UserIdSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribesessionsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribesessions = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    DescribeSessionsRequest: DescribeSessionsRequestSchema,
    DescribeSessionsResult: DescribeSessionsResultSchema,
    Integer: IntegerSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    NetworkAccessConfiguration: NetworkAccessConfigurationSchema,
    Session: SessionSchema,
    SessionConnectionState: SessionConnectionStateSchema,
    SessionList: SessionListSchema,
    SessionState: SessionStateSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserId: UserIdSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDescribesessionsModel.DescribeSessionsHeaders,
    body: 'DescribeSessionsRequest',
    response: { 200: 'DescribeSessionsResult', 480: 'InvalidParameterCombinationException' },
    detail: {
      tags: [],
      description:
        'Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL.',
      operationId: 'DescribeSessions',
    },
  })
