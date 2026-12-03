import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ChannelModeSchema,
  ChannelPrivacySchema,
  ChannelSummarySchema,
  ChannelSummaryListSchema,
  ChimeArnSchema,
  ForbiddenExceptionSchema,
  ListChannelsResponseSchema,
  MetadataSchema,
  NextTokenSchema,
  NonEmptyResourceNameSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottledClientExceptionSchema,
  TimestampSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { ChannelsAppInstanceArnModel } from './model'

export const channelsAppInstanceArn = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ChannelMode: ChannelModeSchema,
    ChannelPrivacy: ChannelPrivacySchema,
    ChannelSummary: ChannelSummarySchema,
    ChannelSummaryList: ChannelSummaryListSchema,
    ChimeArn: ChimeArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    Metadata: MetadataSchema,
    NextToken: NextTokenSchema,
    NonEmptyResourceName: NonEmptyResourceNameSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .get('/channels#app-instance-arn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChannelsAppInstanceArnModel.ListChannelsQuery,
    headers: ChannelsAppInstanceArnModel.ListChannelsHeaders,
    response: {
      200: 'ListChannelsResponse',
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
        '<p>Lists all Channels created under a single Chime App as a paginated list. You can specify filters to narrow results.</p> <p class="title"> <b>Functionality &amp; restrictions</b> </p> <ul> <li> <p>Use privacy = <code>PUBLIC</code> to retrieve all public channels in the account.</p> </li> <li> <p>Only an <code>AppInstanceAdmin</code> can set privacy = <code>PRIVATE</code> to list the private channels in an account.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'ListChannels',
    },
  })
