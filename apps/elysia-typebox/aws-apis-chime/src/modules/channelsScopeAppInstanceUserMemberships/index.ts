import { Elysia } from 'elysia'
import {
  AppInstanceUserMembershipSummarySchema,
  BadRequestExceptionSchema,
  ChannelMembershipForAppInstanceUserSummarySchema,
  ChannelMembershipForAppInstanceUserSummaryListSchema,
  ChannelMembershipTypeSchema,
  ChannelModeSchema,
  ChannelPrivacySchema,
  ChannelSummarySchema,
  ChimeArnSchema,
  ForbiddenExceptionSchema,
  ListChannelMembershipsForAppInstanceUserResponseSchema,
  MetadataSchema,
  NextTokenSchema,
  NonEmptyResourceNameSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottledClientExceptionSchema,
  TimestampSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { ChannelsScopeAppInstanceUserMembershipsModel } from './model'

export const channelsScopeAppInstanceUserMemberships = new Elysia()
  .model({
    AppInstanceUserMembershipSummary: AppInstanceUserMembershipSummarySchema,
    BadRequestException: BadRequestExceptionSchema,
    ChannelMembershipForAppInstanceUserSummary: ChannelMembershipForAppInstanceUserSummarySchema,
    ChannelMembershipForAppInstanceUserSummaryList:
      ChannelMembershipForAppInstanceUserSummaryListSchema,
    ChannelMembershipType: ChannelMembershipTypeSchema,
    ChannelMode: ChannelModeSchema,
    ChannelPrivacy: ChannelPrivacySchema,
    ChannelSummary: ChannelSummarySchema,
    ChimeArn: ChimeArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ListChannelMembershipsForAppInstanceUserResponse:
      ListChannelMembershipsForAppInstanceUserResponseSchema,
    Metadata: MetadataSchema,
    NextToken: NextTokenSchema,
    NonEmptyResourceName: NonEmptyResourceNameSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .get('/channels#scope=app-instance-user-memberships', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ChannelsScopeAppInstanceUserMembershipsModel.ListChannelMembershipsForAppInstanceUserQuery,
    headers:
      ChannelsScopeAppInstanceUserMembershipsModel.ListChannelMembershipsForAppInstanceUserHeaders,
    response: {
      200: 'ListChannelMembershipsForAppInstanceUserResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p> Lists all channels that a particular <code>AppInstanceUser</code> is a part of. Only an <code>AppInstanceAdmin</code> can call the API with a user ARN that is not their own. </p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'ListChannelMembershipsForAppInstanceUser',
    },
  })
