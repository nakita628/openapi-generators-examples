import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ChannelModeSchema,
  ChannelModeratedByAppInstanceUserSummarySchema,
  ChannelModeratedByAppInstanceUserSummaryListSchema,
  ChannelPrivacySchema,
  ChannelSummarySchema,
  ChimeArnSchema,
  ForbiddenExceptionSchema,
  ListChannelsModeratedByAppInstanceUserResponseSchema,
  MetadataSchema,
  NextTokenSchema,
  NonEmptyResourceNameSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottledClientExceptionSchema,
  TimestampSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { ChannelsScopeAppInstanceUserModeratedChannelsModel } from './model'

export const channelsScopeAppInstanceUserModeratedChannels = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ChannelMode: ChannelModeSchema,
    ChannelModeratedByAppInstanceUserSummary: ChannelModeratedByAppInstanceUserSummarySchema,
    ChannelModeratedByAppInstanceUserSummaryList:
      ChannelModeratedByAppInstanceUserSummaryListSchema,
    ChannelPrivacy: ChannelPrivacySchema,
    ChannelSummary: ChannelSummarySchema,
    ChimeArn: ChimeArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ListChannelsModeratedByAppInstanceUserResponse:
      ListChannelsModeratedByAppInstanceUserResponseSchema,
    Metadata: MetadataSchema,
    NextToken: NextTokenSchema,
    NonEmptyResourceName: NonEmptyResourceNameSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .get('/channels#scope=app-instance-user-moderated-channels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ChannelsScopeAppInstanceUserModeratedChannelsModel.ListChannelsModeratedByAppInstanceUserQuery,
    headers:
      ChannelsScopeAppInstanceUserModeratedChannelsModel.ListChannelsModeratedByAppInstanceUserHeaders,
    response: {
      200: 'ListChannelsModeratedByAppInstanceUserResponse',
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
        '<p>A list of the channels moderated by an <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'ListChannelsModeratedByAppInstanceUser',
    },
  })
