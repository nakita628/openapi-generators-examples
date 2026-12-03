import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbuseReportSchema,
  AbuseTypeSchema,
  ActivityListResponseSchema,
  CaptionListResponseSchema,
  CaptionSchema,
  CdnSettingsSchema,
  ChannelAuditDetailsSchema,
  ChannelBannerResourceSchema,
  ChannelBrandingSettingsSchema,
  ChannelContentDetailsSchema,
  ChannelContentOwnerDetailsSchema,
  ChannelConversionPingsSchema,
  ChannelListResponseSchema,
  ChannelLocalizationSchema,
  ChannelSchema,
  ChannelSectionContentDetailsSchema,
  ChannelSectionListResponseSchema,
  ChannelSectionLocalizationSchema,
  ChannelSectionSchema,
  ChannelSectionSnippetSchema,
  ChannelSectionTargetingSchema,
  ChannelSnippetSchema,
  ChannelStatisticsSchema,
  ChannelStatusSchema,
  ChannelTopicDetailsSchema,
  CommentListResponseSchema,
  CommentSchema,
  CommentSnippetSchema,
  CommentThreadListResponseSchema,
  CommentThreadRepliesSchema,
  CommentThreadSchema,
  CommentThreadSnippetSchema,
  CuepointSchema,
  EntitySchema,
  I18nLanguageListResponseSchema,
  I18nRegionListResponseSchema,
  LiveBroadcastContentDetailsSchema,
  LiveBroadcastListResponseSchema,
  LiveBroadcastMonetizationDetailsSchema,
  LiveBroadcastSchema,
  LiveBroadcastSnippetSchema,
  LiveBroadcastStatisticsSchema,
  LiveBroadcastStatusSchema,
  LiveChatBanSchema,
  LiveChatBanSnippetSchema,
  LiveChatMessageAuthorDetailsSchema,
  LiveChatMessageListResponseSchema,
  LiveChatMessageSchema,
  LiveChatMessageSnippetSchema,
  LiveChatModeratorListResponseSchema,
  LiveChatModeratorSchema,
  LiveChatModeratorSnippetSchema,
  LiveStreamContentDetailsSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
  LiveStreamSnippetSchema,
  LiveStreamStatusSchema,
  MemberListResponseSchema,
  MembershipsLevelListResponseSchema,
  PlaylistContentDetailsSchema,
  PlaylistImageListResponseSchema,
  PlaylistImageSchema,
  PlaylistImageSnippetSchema,
  PlaylistItemContentDetailsSchema,
  PlaylistItemListResponseSchema,
  PlaylistItemSchema,
  PlaylistItemSnippetSchema,
  PlaylistItemStatusSchema,
  PlaylistListResponseSchema,
  PlaylistLocalizationSchema,
  PlaylistPlayerSchema,
  PlaylistSchema,
  PlaylistSnippetSchema,
  PlaylistStatusSchema,
  RelatedEntitySchema,
  SearchListResponseSchema,
  SubscriptionContentDetailsSchema,
  SubscriptionListResponseSchema,
  SubscriptionSchema,
  SubscriptionSnippetSchema,
  SubscriptionSubscriberSnippetSchema,
  SuperChatEventListResponseSchema,
  TestItemSchema,
  TestItemTestItemSnippetSchema,
  ThirdPartyLinkListResponseSchema,
  ThirdPartyLinkSchema,
  ThirdPartyLinkSnippetSchema,
  ThirdPartyLinkStatusSchema,
  ThumbnailSetResponseSchema,
  VideoAbuseReportReasonListResponseSchema,
  VideoAgeGatingSchema,
  VideoCategoryListResponseSchema,
  VideoContentDetailsSchema,
  VideoFileDetailsSchema,
  VideoGetRatingResponseSchema,
  VideoListResponseSchema,
  VideoLiveStreamingDetailsSchema,
  VideoLocalizationSchema,
  VideoMonetizationDetailsSchema,
  VideoPlayerSchema,
  VideoProcessingDetailsSchema,
  VideoProjectDetailsSchema,
  VideoRecordingDetailsSchema,
  VideoSchema,
  VideoSnippetSchema,
  VideoStatisticsSchema,
  VideoStatusSchema,
  VideoSuggestionsSchema,
  VideoTopicDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const youtubeRouter = t.router({
  postYoutubeV3AbuseReports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'abuseTypes?': type(AbuseTypeSchema).array(),
        'description?': 'string',
        'relatedEntities?': type(RelatedEntitySchema).array(),
        'subject?': EntitySchema,
      }),
    )
    .output(AbuseReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Activities: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'channelId?': 'string',
        'home?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'mine?': 'boolean',
        'pageToken?': 'string',
        'publishedAfter?': 'string',
        'publishedBefore?': 'string',
        'regionCode?': 'string',
      }),
    )
    .output(ActivityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Captions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        videoId: 'string',
        'id?': 'string[]',
        'onBehalfOf?': 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .output(CaptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Captions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOf?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'sync?': 'boolean',
      }),
    )
    .output(CaptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Captions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOf?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'sync?': 'boolean',
      }),
    )
    .output(CaptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Captions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOf?': 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CaptionsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOf?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'tfmt?': 'string',
        'tlang?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelBannersInsert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'channelId?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
      }),
    )
    .output(ChannelBannerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ChannelSections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'channelId?': 'string',
        'hl?': 'string',
        'id?': 'string[]',
        'mine?': 'boolean',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .output(ChannelSectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ChannelSections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'contentDetails?': ChannelSectionContentDetailsSchema.describe(
          'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the channel section.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
        ),
        'localizations?': type({ '[string]': ChannelSectionLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'snippet?': ChannelSectionSnippetSchema.describe(
          'The snippet object contains basic details about the channel section, such as its type, style and title.',
        ),
        'targeting?': ChannelSectionTargetingSchema.describe(
          'The targeting object contains basic targeting settings about the channel section.',
        ),
      }),
    )
    .output(ChannelSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelSections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'contentDetails?': ChannelSectionContentDetailsSchema.describe(
          'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the channel section.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
        ),
        'localizations?': type({ '[string]': ChannelSectionLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'snippet?': ChannelSectionSnippetSchema.describe(
          'The snippet object contains basic details about the channel section, such as its type, style and title.',
        ),
        'targeting?': ChannelSectionTargetingSchema.describe(
          'The targeting object contains basic targeting settings about the channel section.',
        ),
      }),
    )
    .output(ChannelSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ChannelSections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Channels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'categoryId?': 'string',
        'forHandle?': 'string',
        'forUsername?': 'string',
        'hl?': 'string',
        'id?': 'string[]',
        'managedByMe?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'mine?': 'boolean',
        'mySubscribers?': 'boolean',
        'onBehalfOfContentOwner?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ChannelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Channels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'auditDetails?': ChannelAuditDetailsSchema.describe(
          'The auditionDetails object encapsulates channel data that is relevant for YouTube Partners during the audition process.',
        ),
        'brandingSettings?': ChannelBrandingSettingsSchema.describe(
          'The brandingSettings object encapsulates information about the branding of the channel.',
        ),
        'contentDetails?': ChannelContentDetailsSchema.describe(
          "The contentDetails object encapsulates information about the channel's content.",
        ),
        'contentOwnerDetails?': ChannelContentOwnerDetailsSchema.describe(
          'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
        ),
        'conversionPings?': ChannelConversionPingsSchema.describe(
          'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the channel.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
        ),
        'localizations?': type({ '[string]': ChannelLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'snippet?': ChannelSnippetSchema.describe(
          'The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.',
        ),
        'statistics?': ChannelStatisticsSchema.describe(
          'The statistics object encapsulates statistics for the channel.',
        ),
        'status?': ChannelStatusSchema.describe(
          'The status object encapsulates information about the privacy status of the channel.',
        ),
        'topicDetails?': ChannelTopicDetailsSchema.describe(
          'The topicDetails object encapsulates information about Freebase topics associated with the channel.',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CommentThreads: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'allThreadsRelatedToChannelId?': 'string',
        'channelId?': 'string',
        'id?': 'string[]',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'moderationStatus?': "'published' | 'heldForReview' | 'likelySpam' | 'rejected'",
        'order?': "'orderUnspecified' | 'time' | 'relevance'",
        'pageToken?': 'string',
        'searchTerms?': 'string',
        'textFormat?': "'textFormatUnspecified' | 'html' | 'plainText'",
        'videoId?': 'string',
      }),
    )
    .output(CommentThreadListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3CommentThreads: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'part?': 'string[]',
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment thread.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
        ),
        'replies?': CommentThreadRepliesSchema.describe(
          'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
        ),
        'snippet?': CommentThreadSnippetSchema.describe(
          'The snippet object contains basic details about the comment thread and also the top level comment.',
        ),
      }),
    )
    .output(CommentThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentThreads: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment thread.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
        ),
        'replies?': CommentThreadRepliesSchema.describe(
          'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
        ),
        'snippet?': CommentThreadSnippetSchema.describe(
          'The snippet object contains basic details about the comment thread and also the top level comment.',
        ),
      }),
    )
    .output(CommentThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Comments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'id?': 'string[]',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'pageToken?': 'string',
        'parentId?': 'string',
        'textFormat?': "'textFormatUnspecified' | 'html' | 'plainText'",
      }),
    )
    .output(CommentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Comments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
        ),
        'snippet?': CommentSnippetSchema.describe(
          'The snippet object contains basic details about the comment.',
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Comments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
        ),
        'snippet?': CommentSnippetSchema.describe(
          'The snippet object contains basic details about the comment.',
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Comments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsMarkAsSpam: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsSetModerationStatus: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string[]',
        moderationStatus: "'published' | 'heldForReview' | 'likelySpam' | 'rejected'",
        'banAuthor?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nLanguages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'hl?': 'string',
      }),
    )
    .output(I18nLanguageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nRegions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'hl?': 'string',
      }),
    )
    .output(I18nRegionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveBroadcasts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'broadcastStatus?':
          "'broadcastStatusFilterUnspecified' | 'all' | 'active' | 'upcoming' | 'completed'",
        'broadcastType?': "'broadcastTypeFilterUnspecified' | 'all' | 'event' | 'persistent'",
        'id?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'mine?': 'boolean',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(LiveBroadcastListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveBroadcasts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'contentDetails?': LiveBroadcastContentDetailsSchema.describe(
          "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the broadcast.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
        ),
        'monetizationDetails?': LiveBroadcastMonetizationDetailsSchema.describe(
          "The monetizationDetails object contains information about the event's monetization details.",
        ),
        'snippet?': LiveBroadcastSnippetSchema.describe(
          'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
        ),
        'statistics?': LiveBroadcastStatisticsSchema.describe(
          "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
        ),
        'status?': LiveBroadcastStatusSchema.describe(
          "The status object contains information about the event's status.",
        ),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcasts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'contentDetails?': LiveBroadcastContentDetailsSchema.describe(
          "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the broadcast.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
        ),
        'monetizationDetails?': LiveBroadcastMonetizationDetailsSchema.describe(
          "The monetizationDetails object contains information about the event's monetization details.",
        ),
        'snippet?': LiveBroadcastSnippetSchema.describe(
          'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
        ),
        'statistics?': LiveBroadcastStatisticsSchema.describe(
          "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
        ),
        'status?': LiveBroadcastStatusSchema.describe(
          "The status object contains information about the event's status.",
        ),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveBroadcasts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsBind: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'streamId?': 'string',
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsCuepoint: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'id?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'part?': 'string[]',
        'cueType?': "'cueTypeUnspecified' | 'cueTypeAd'",
        'durationSecs?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The duration of this cuepoint.',
        ),
        'etag?': 'string',
        'insertionOffsetTimeMs?': type('string').describe(
          'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
        ),
        'walltimeMs?': type('string').describe(
          'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
        ),
      }),
    )
    .output(CuepointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsTransition: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        broadcastStatus: "'statusUnspecified' | 'testing' | 'live' | 'complete'",
        id: 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatBans: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe('The ID that YouTube assigns to uniquely identify the ban.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
        ),
        'snippet?': LiveChatBanSnippetSchema.describe(
          'The `snippet` object contains basic details about the ban.',
        ),
      }),
    )
    .output(LiveChatBanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatBans: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        liveChatId: 'string',
        part: 'string[]',
        'hl?': 'string',
        'maxResults?': 'number.integer >= 200 & number.integer <= 2000',
        'pageToken?': 'string',
        'profileImageSize?': 'number.integer >= 16 & number.integer <= 720',
      }),
    )
    .output(LiveChatMessageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'authorDetails?': LiveChatMessageAuthorDetailsSchema.describe(
          'The authorDetails object contains basic details about the user that posted this message.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the message.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
        ),
        'snippet?': LiveChatMessageSnippetSchema.describe(
          'The snippet object contains basic details about the message.',
        ),
      }),
    )
    .output(LiveChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatModerators: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        liveChatId: 'string',
        part: 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'pageToken?': 'string',
      }),
    )
    .output(LiveChatModeratorListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatModerators: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the moderator.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
        ),
        'snippet?': LiveChatModeratorSnippetSchema.describe(
          'The snippet object contains basic details about the moderator.',
        ),
      }),
    )
    .output(LiveChatModeratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatModerators: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveStreams: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'id?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'mine?': 'boolean',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(LiveStreamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveStreams: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'cdn?': CdnSettingsSchema.describe(
          "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
        ),
        'contentDetails?': LiveStreamContentDetailsSchema.describe(
          'The content_details object contains information about the stream, including the closed captions ingestion URL.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the stream.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
        ),
        'snippet?': LiveStreamSnippetSchema.describe(
          'The snippet object contains basic details about the stream, including its channel, title, and description.',
        ),
        'status?': LiveStreamStatusSchema.describe(
          "The status object contains information about live stream's status.",
        ),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveStreams: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'cdn?': CdnSettingsSchema.describe(
          "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
        ),
        'contentDetails?': LiveStreamContentDetailsSchema.describe(
          'The content_details object contains information about the stream, including the closed captions ingestion URL.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the stream.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
        ),
        'snippet?': LiveStreamSnippetSchema.describe(
          'The snippet object contains basic details about the stream, including its channel, title, and description.',
        ),
        'status?': LiveStreamStatusSchema.describe(
          "The status object contains information about live stream's status.",
        ),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveStreams: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Members: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'filterByMemberChannelId?': 'string',
        'hasAccessToLevel?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 1000',
        'mode?': "'listMembersModeUnknown' | 'updates' | 'all_current'",
        'pageToken?': 'string',
      }),
    )
    .output(MemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3MembershipsLevels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
      }),
    )
    .output(MembershipsLevelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistImages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'pageToken?': 'string',
        'parent?': 'string',
        'part?': 'string[]',
      }),
    )
    .output(PlaylistImageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistImages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'part?': 'string[]',
        'id?': type('string').describe('Identifies this resource (playlist id and image type).'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
        ),
        'snippet?': PlaylistImageSnippetSchema,
      }),
    )
    .output(PlaylistImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistImages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'part?': 'string[]',
      }),
    )
    .output(PlaylistImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistImages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'id?': 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'id?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'onBehalfOfContentOwner?': 'string',
        'pageToken?': 'string',
        'playlistId?': 'string',
        'videoId?': 'string',
      }),
    )
    .output(PlaylistItemListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'contentDetails?': PlaylistItemContentDetailsSchema.describe(
          'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist item.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
        ),
        'snippet?': PlaylistItemSnippetSchema.describe(
          'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
        ),
        'status?': PlaylistItemStatusSchema.describe(
          "The status object contains information about the playlist item's privacy status.",
        ),
      }),
    )
    .output(PlaylistItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'contentDetails?': PlaylistItemContentDetailsSchema.describe(
          'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist item.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
        ),
        'snippet?': PlaylistItemSnippetSchema.describe(
          'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
        ),
        'status?': PlaylistItemStatusSchema.describe(
          "The status object contains information about the playlist item's privacy status.",
        ),
      }),
    )
    .output(PlaylistItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Playlists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'channelId?': 'string',
        'hl?': 'string',
        'id?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'mine?': 'boolean',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(PlaylistListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Playlists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'contentDetails?': PlaylistContentDetailsSchema.describe(
          'The contentDetails object contains information like video count.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
        ),
        'localizations?': type({ '[string]': PlaylistLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'player?': PlaylistPlayerSchema.describe(
          'The player object contains information that you would use to play the playlist in an embedded player.',
        ),
        'snippet?': PlaylistSnippetSchema.describe(
          'The snippet object contains basic details about the playlist, such as its title and description.',
        ),
        'status?': PlaylistStatusSchema.describe(
          'The status object contains status information for the playlist.',
        ),
      }),
    )
    .output(PlaylistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Playlists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'contentDetails?': PlaylistContentDetailsSchema.describe(
          'The contentDetails object contains information like video count.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
        ),
        'localizations?': type({ '[string]': PlaylistLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'player?': PlaylistPlayerSchema.describe(
          'The player object contains information that you would use to play the playlist in an embedded player.',
        ),
        'snippet?': PlaylistSnippetSchema.describe(
          'The snippet object contains basic details about the playlist, such as its title and description.',
        ),
        'status?': PlaylistStatusSchema.describe(
          'The status object contains status information for the playlist.',
        ),
      }),
    )
    .output(PlaylistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Playlists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Search: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'channelId?': 'string',
        'channelType?': "'channelTypeUnspecified' | 'any' | 'show'",
        'eventType?': "'none' | 'upcoming' | 'live' | 'completed'",
        'forContentOwner?': 'boolean',
        'forDeveloper?': 'boolean',
        'forMine?': 'boolean',
        'location?': 'string',
        'locationRadius?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'onBehalfOfContentOwner?': 'string',
        'order?':
          "'searchSortUnspecified' | 'date' | 'rating' | 'viewCount' | 'relevance' | 'title' | 'videoCount'",
        'pageToken?': 'string',
        'publishedAfter?': 'string',
        'publishedBefore?': 'string',
        'q?': 'string',
        'regionCode?': 'string',
        'relevanceLanguage?': 'string',
        'safeSearch?': "'safeSearchSettingUnspecified' | 'none' | 'moderate' | 'strict'",
        'topicId?': 'string',
        'type?': 'string[]',
        'videoCaption?': "'videoCaptionUnspecified' | 'any' | 'closedCaption' | 'none'",
        'videoCategoryId?': 'string',
        'videoDefinition?': "'any' | 'standard' | 'high'",
        'videoDimension?': "'any' | '2d' | '3d'",
        'videoDuration?': "'videoDurationUnspecified' | 'any' | 'short' | 'medium' | 'long'",
        'videoEmbeddable?': "'videoEmbeddableUnspecified' | 'any' | 'true'",
        'videoLicense?': "'any' | 'youtube' | 'creativeCommon'",
        'videoPaidProductPlacement?': "'videoPaidProductPlacementUnspecified' | 'any' | 'true'",
        'videoSyndicated?': "'videoSyndicatedUnspecified' | 'any' | 'true'",
        'videoType?': "'videoTypeUnspecified' | 'any' | 'movie' | 'episode'",
      }),
    )
    .output(SearchListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Subscriptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'channelId?': 'string',
        'forChannelId?': 'string',
        'id?': 'string[]',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50',
        'mine?': 'boolean',
        'myRecentSubscribers?': 'boolean',
        'mySubscribers?': 'boolean',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'order?': "'subscriptionOrderUnspecified' | 'relevance' | 'unread' | 'alphabetical'",
        'pageToken?': 'string',
      }),
    )
    .output(SubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Subscriptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'contentDetails?': SubscriptionContentDetailsSchema.describe(
          'The contentDetails object contains basic statistics about the subscription.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the subscription.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
        ),
        'snippet?': SubscriptionSnippetSchema.describe(
          'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
        ),
        'subscriberSnippet?': SubscriptionSubscriberSnippetSchema.describe(
          'The subscriberSnippet object contains basic details about the subscriber.',
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Subscriptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3SuperChatEvents: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'hl?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'pageToken?': 'string',
      }),
    )
    .output(SuperChatEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Tests: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'externalChannelId?': 'string',
        'featuredPart?': 'boolean',
        'gaia?': 'string',
        'id?': 'string',
        'snippet?': TestItemTestItemSnippetSchema,
      }),
    )
    .output(TestItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ThirdPartyLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'externalChannelId?': 'string',
        'linkingToken?': 'string',
        'type?': "'linkUnspecified' | 'channelToStoreLink'",
      }),
    )
    .output(ThirdPartyLinkListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ThirdPartyLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'externalChannelId?': 'string',
        'etag?': type('string').describe('Etag of this resource'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
        ),
        'linkingToken?': type('string').describe(
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
        ),
        'snippet?': ThirdPartyLinkSnippetSchema.describe(
          'The snippet object contains basic details about the third- party account link.',
        ),
        'status?': ThirdPartyLinkStatusSchema.describe(
          'The status object contains information about the status of the link.',
        ),
      }),
    )
    .output(ThirdPartyLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThirdPartyLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'externalChannelId?': 'string',
        'etag?': type('string').describe('Etag of this resource'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
        ),
        'linkingToken?': type('string').describe(
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
        ),
        'snippet?': ThirdPartyLinkSnippetSchema.describe(
          'The snippet object contains basic details about the third- party account link.',
        ),
        'status?': ThirdPartyLinkStatusSchema.describe(
          'The status object contains information about the status of the link.',
        ),
      }),
    )
    .output(ThirdPartyLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ThirdPartyLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        linkingToken: 'string',
        type: "'linkUnspecified' | 'channelToStoreLink'",
        'externalChannelId?': 'string',
        'part?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThumbnailsSet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        videoId: 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .output(ThumbnailSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoAbuseReportReasons: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'hl?': 'string',
      }),
    )
    .output(VideoAbuseReportReasonListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoCategories: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'hl?': 'string',
        'id?': 'string[]',
        'regionCode?': 'string',
      }),
    )
    .output(VideoCategoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Videos: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'chart?': "'chartUnspecified' | 'mostPopular'",
        'hl?': 'string',
        'id?': 'string[]',
        'locale?': 'string',
        'maxHeight?': 'number.integer >= 72 & number.integer <= 8192',
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'maxWidth?': 'number.integer >= 72 & number.integer <= 8192',
        'myRating?': "'none' | 'like' | 'dislike'",
        'onBehalfOfContentOwner?': 'string',
        'pageToken?': 'string',
        'regionCode?': 'string',
        'videoCategoryId?': 'string',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Videos: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'onBehalfOfContentOwner?': 'string',
        'ageGating?': VideoAgeGatingSchema.describe(
          'Age restriction details related to a video. This data can only be retrieved by the video owner.',
        ),
        'contentDetails?': VideoContentDetailsSchema.describe(
          'The contentDetails object contains information about the video content, including the length of the video and its aspect ratio.',
        ),
        'etag?': type('string').describe('Etag of this resource.'),
        'fileDetails?': VideoFileDetailsSchema.describe(
          "The fileDetails object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner.",
        ),
        'id?': type('string').describe('The ID that YouTube uses to uniquely identify the video.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
        ),
        'liveStreamingDetails?': VideoLiveStreamingDetailsSchema.describe(
          'The liveStreamingDetails object contains metadata about a live video broadcast. The object will only be present in a video resource if the video is an upcoming, live, or completed live broadcast.',
        ),
        'localizations?': type({ '[string]': VideoLocalizationSchema }).describe(
          'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
        ),
        'monetizationDetails?': VideoMonetizationDetailsSchema.describe(
          'The monetizationDetails object encapsulates information about the monetization status of the video.',
        ),
        'player?': VideoPlayerSchema.describe(
          'The player object contains information that you would use to play the video in an embedded player.',
        ),
        'processingDetails?': VideoProcessingDetailsSchema.describe(
          "The processingDetails object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the current processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The processingProgress object is designed to be polled so that the video uploaded can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
        ),
        'projectDetails?': VideoProjectDetailsSchema.describe(
          'The projectDetails object contains information about the project specific video metadata. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
        ),
        'recordingDetails?': VideoRecordingDetailsSchema.describe(
          'The recordingDetails object encapsulates information about the location, date and address where the video was recorded.',
        ),
        'snippet?': VideoSnippetSchema.describe(
          'The snippet object contains basic details about the video, such as its title, description, and category.',
        ),
        'statistics?': VideoStatisticsSchema.describe(
          'The statistics object contains statistics about the video.',
        ),
        'status?': VideoStatusSchema.describe(
          "The status object contains information about the video's uploading, processing, and privacy statuses.",
        ),
        'suggestions?': VideoSuggestionsSchema.describe(
          'The suggestions object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner.',
        ),
        'topicDetails?': VideoTopicDetailsSchema.describe(
          'The topicDetails object encapsulates information about Freebase topics associated with the video.',
        ),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Videos: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        part: 'string[]',
        'autoLevels?': 'boolean',
        'notifySubscribers?': 'boolean',
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'stabilize?': 'boolean',
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Videos: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideosGetRating: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string[]',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .output(VideoGetRatingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosRate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        rating: "'none' | 'like' | 'dislike'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosReportAbuse: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'onBehalfOfContentOwner?': 'string',
        'comments?': type('string').describe('Additional comments regarding the abuse report.'),
        'language?': type('string').describe('The language that the content was viewed in.'),
        'reasonId?': type('string').describe(
          'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
        ),
        'secondaryReasonId?': type('string').describe(
          'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
        ),
        'videoId?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the video.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksSet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        channelId: 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksUnset: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        channelId: 'string',
        'onBehalfOfContentOwner?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
