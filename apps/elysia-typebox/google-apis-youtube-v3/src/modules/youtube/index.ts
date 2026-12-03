import { Elysia, t } from 'elysia'
import {
  AbuseReportSchema,
  AbuseTypeSchema,
  AccessPolicySchema,
  ActivitySchema,
  ActivityContentDetailsSchema,
  ActivityContentDetailsBulletinSchema,
  ActivityContentDetailsChannelItemSchema,
  ActivityContentDetailsCommentSchema,
  ActivityContentDetailsFavoriteSchema,
  ActivityContentDetailsLikeSchema,
  ActivityContentDetailsPlaylistItemSchema,
  ActivityContentDetailsPromotedItemSchema,
  ActivityContentDetailsRecommendationSchema,
  ActivityContentDetailsSocialSchema,
  ActivityContentDetailsSubscriptionSchema,
  ActivityContentDetailsUploadSchema,
  ActivityListResponseSchema,
  ActivitySnippetSchema,
  CaptionSchema,
  CaptionListResponseSchema,
  CaptionSnippetSchema,
  CdnSettingsSchema,
  ChannelSchema,
  ChannelAuditDetailsSchema,
  ChannelBannerResourceSchema,
  ChannelBrandingSettingsSchema,
  ChannelContentDetailsSchema,
  ChannelContentOwnerDetailsSchema,
  ChannelConversionPingSchema,
  ChannelConversionPingsSchema,
  ChannelListResponseSchema,
  ChannelLocalizationSchema,
  ChannelProfileDetailsSchema,
  ChannelSectionSchema,
  ChannelSectionContentDetailsSchema,
  ChannelSectionListResponseSchema,
  ChannelSectionLocalizationSchema,
  ChannelSectionSnippetSchema,
  ChannelSectionTargetingSchema,
  ChannelSettingsSchema,
  ChannelSnippetSchema,
  ChannelStatisticsSchema,
  ChannelStatusSchema,
  ChannelToStoreLinkDetailsSchema,
  ChannelToStoreLinkDetailsBillingDetailsSchema,
  ChannelTopicDetailsSchema,
  CommentSchema,
  CommentListResponseSchema,
  CommentSnippetSchema,
  CommentSnippetAuthorChannelIdSchema,
  CommentThreadSchema,
  CommentThreadListResponseSchema,
  CommentThreadRepliesSchema,
  CommentThreadSnippetSchema,
  ContentRatingSchema,
  CuepointSchema,
  CuepointScheduleSchema,
  EntitySchema,
  GeoPointSchema,
  I18nLanguageSchema,
  I18nLanguageListResponseSchema,
  I18nLanguageSnippetSchema,
  I18nRegionSchema,
  I18nRegionListResponseSchema,
  I18nRegionSnippetSchema,
  ImageSettingsSchema,
  IngestionInfoSchema,
  InvideoBrandingSchema,
  InvideoPositionSchema,
  InvideoTimingSchema,
  LanguageTagSchema,
  LevelDetailsSchema,
  LiveBroadcastSchema,
  LiveBroadcastContentDetailsSchema,
  LiveBroadcastListResponseSchema,
  LiveBroadcastMonetizationDetailsSchema,
  LiveBroadcastSnippetSchema,
  LiveBroadcastStatisticsSchema,
  LiveBroadcastStatusSchema,
  LiveChatBanSchema,
  LiveChatBanSnippetSchema,
  LiveChatFanFundingEventDetailsSchema,
  LiveChatGiftMembershipReceivedDetailsSchema,
  LiveChatMemberMilestoneChatDetailsSchema,
  LiveChatMembershipGiftingDetailsSchema,
  LiveChatMessageSchema,
  LiveChatMessageAuthorDetailsSchema,
  LiveChatMessageDeletedDetailsSchema,
  LiveChatMessageListResponseSchema,
  LiveChatMessageRetractedDetailsSchema,
  LiveChatMessageSnippetSchema,
  LiveChatModeratorSchema,
  LiveChatModeratorListResponseSchema,
  LiveChatModeratorSnippetSchema,
  LiveChatNewSponsorDetailsSchema,
  LiveChatPollDetailsSchema,
  LiveChatPollDetailsPollMetadataSchema,
  LiveChatPollDetailsPollMetadataPollOptionSchema,
  LiveChatSuperChatDetailsSchema,
  LiveChatSuperStickerDetailsSchema,
  LiveChatTextMessageDetailsSchema,
  LiveChatUserBannedMessageDetailsSchema,
  LiveStreamSchema,
  LiveStreamConfigurationIssueSchema,
  LiveStreamContentDetailsSchema,
  LiveStreamHealthStatusSchema,
  LiveStreamListResponseSchema,
  LiveStreamSnippetSchema,
  LiveStreamStatusSchema,
  LocalizedPropertySchema,
  LocalizedStringSchema,
  MemberSchema,
  MemberListResponseSchema,
  MemberSnippetSchema,
  MembershipsDetailsSchema,
  MembershipsDurationSchema,
  MembershipsDurationAtLevelSchema,
  MembershipsLevelSchema,
  MembershipsLevelListResponseSchema,
  MembershipsLevelSnippetSchema,
  MonitorStreamInfoSchema,
  PageInfoSchema,
  PlaylistSchema,
  PlaylistContentDetailsSchema,
  PlaylistImageSchema,
  PlaylistImageListResponseSchema,
  PlaylistImageSnippetSchema,
  PlaylistItemSchema,
  PlaylistItemContentDetailsSchema,
  PlaylistItemListResponseSchema,
  PlaylistItemSnippetSchema,
  PlaylistItemStatusSchema,
  PlaylistListResponseSchema,
  PlaylistLocalizationSchema,
  PlaylistPlayerSchema,
  PlaylistSnippetSchema,
  PlaylistStatusSchema,
  PropertyValueSchema,
  RelatedEntitySchema,
  ResourceIdSchema,
  SearchListResponseSchema,
  SearchResultSchema,
  SearchResultSnippetSchema,
  SubscriptionSchema,
  SubscriptionContentDetailsSchema,
  SubscriptionListResponseSchema,
  SubscriptionSnippetSchema,
  SubscriptionSubscriberSnippetSchema,
  SuperChatEventSchema,
  SuperChatEventListResponseSchema,
  SuperChatEventSnippetSchema,
  SuperStickerMetadataSchema,
  TestItemSchema,
  TestItemTestItemSnippetSchema,
  ThirdPartyLinkSchema,
  ThirdPartyLinkListResponseSchema,
  ThirdPartyLinkSnippetSchema,
  ThirdPartyLinkStatusSchema,
  ThumbnailSchema,
  ThumbnailDetailsSchema,
  ThumbnailSetResponseSchema,
  TokenPaginationSchema,
  VideoSchema,
  VideoAbuseReportSchema,
  VideoAbuseReportReasonSchema,
  VideoAbuseReportReasonListResponseSchema,
  VideoAbuseReportReasonSnippetSchema,
  VideoAbuseReportSecondaryReasonSchema,
  VideoAgeGatingSchema,
  VideoCategorySchema,
  VideoCategoryListResponseSchema,
  VideoCategorySnippetSchema,
  VideoContentDetailsSchema,
  VideoContentDetailsRegionRestrictionSchema,
  VideoFileDetailsSchema,
  VideoFileDetailsAudioStreamSchema,
  VideoFileDetailsVideoStreamSchema,
  VideoGetRatingResponseSchema,
  VideoListResponseSchema,
  VideoLiveStreamingDetailsSchema,
  VideoLocalizationSchema,
  VideoMonetizationDetailsSchema,
  VideoPlayerSchema,
  VideoProcessingDetailsSchema,
  VideoProcessingDetailsProcessingProgressSchema,
  VideoProjectDetailsSchema,
  VideoRatingSchema,
  VideoRecordingDetailsSchema,
  VideoSnippetSchema,
  VideoStatisticsSchema,
  VideoStatusSchema,
  VideoSuggestionsSchema,
  VideoSuggestionsTagSuggestionSchema,
  VideoTopicDetailsSchema,
  WatchSettingsSchema,
} from '../../components/schemas'
import { YoutubeModel } from './model'

export const youtube = new Elysia()
  .model({
    AbuseReport: AbuseReportSchema,
    AbuseType: AbuseTypeSchema,
    AccessPolicy: AccessPolicySchema,
    Activity: ActivitySchema,
    ActivityContentDetails: ActivityContentDetailsSchema,
    ActivityContentDetailsBulletin: ActivityContentDetailsBulletinSchema,
    ActivityContentDetailsChannelItem: ActivityContentDetailsChannelItemSchema,
    ActivityContentDetailsComment: ActivityContentDetailsCommentSchema,
    ActivityContentDetailsFavorite: ActivityContentDetailsFavoriteSchema,
    ActivityContentDetailsLike: ActivityContentDetailsLikeSchema,
    ActivityContentDetailsPlaylistItem: ActivityContentDetailsPlaylistItemSchema,
    ActivityContentDetailsPromotedItem: ActivityContentDetailsPromotedItemSchema,
    ActivityContentDetailsRecommendation: ActivityContentDetailsRecommendationSchema,
    ActivityContentDetailsSocial: ActivityContentDetailsSocialSchema,
    ActivityContentDetailsSubscription: ActivityContentDetailsSubscriptionSchema,
    ActivityContentDetailsUpload: ActivityContentDetailsUploadSchema,
    ActivityListResponse: ActivityListResponseSchema,
    ActivitySnippet: ActivitySnippetSchema,
    Caption: CaptionSchema,
    CaptionListResponse: CaptionListResponseSchema,
    CaptionSnippet: CaptionSnippetSchema,
    CdnSettings: CdnSettingsSchema,
    Channel: ChannelSchema,
    ChannelAuditDetails: ChannelAuditDetailsSchema,
    ChannelBannerResource: ChannelBannerResourceSchema,
    ChannelBrandingSettings: ChannelBrandingSettingsSchema,
    ChannelContentDetails: ChannelContentDetailsSchema,
    ChannelContentOwnerDetails: ChannelContentOwnerDetailsSchema,
    ChannelConversionPing: ChannelConversionPingSchema,
    ChannelConversionPings: ChannelConversionPingsSchema,
    ChannelListResponse: ChannelListResponseSchema,
    ChannelLocalization: ChannelLocalizationSchema,
    ChannelProfileDetails: ChannelProfileDetailsSchema,
    ChannelSection: ChannelSectionSchema,
    ChannelSectionContentDetails: ChannelSectionContentDetailsSchema,
    ChannelSectionListResponse: ChannelSectionListResponseSchema,
    ChannelSectionLocalization: ChannelSectionLocalizationSchema,
    ChannelSectionSnippet: ChannelSectionSnippetSchema,
    ChannelSectionTargeting: ChannelSectionTargetingSchema,
    ChannelSettings: ChannelSettingsSchema,
    ChannelSnippet: ChannelSnippetSchema,
    ChannelStatistics: ChannelStatisticsSchema,
    ChannelStatus: ChannelStatusSchema,
    ChannelToStoreLinkDetails: ChannelToStoreLinkDetailsSchema,
    ChannelToStoreLinkDetailsBillingDetails: ChannelToStoreLinkDetailsBillingDetailsSchema,
    ChannelTopicDetails: ChannelTopicDetailsSchema,
    Comment: CommentSchema,
    CommentListResponse: CommentListResponseSchema,
    CommentSnippet: CommentSnippetSchema,
    CommentSnippetAuthorChannelId: CommentSnippetAuthorChannelIdSchema,
    CommentThread: CommentThreadSchema,
    CommentThreadListResponse: CommentThreadListResponseSchema,
    CommentThreadReplies: CommentThreadRepliesSchema,
    CommentThreadSnippet: CommentThreadSnippetSchema,
    ContentRating: ContentRatingSchema,
    Cuepoint: CuepointSchema,
    CuepointSchedule: CuepointScheduleSchema,
    Entity: EntitySchema,
    GeoPoint: GeoPointSchema,
    I18nLanguage: I18nLanguageSchema,
    I18nLanguageListResponse: I18nLanguageListResponseSchema,
    I18nLanguageSnippet: I18nLanguageSnippetSchema,
    I18nRegion: I18nRegionSchema,
    I18nRegionListResponse: I18nRegionListResponseSchema,
    I18nRegionSnippet: I18nRegionSnippetSchema,
    ImageSettings: ImageSettingsSchema,
    IngestionInfo: IngestionInfoSchema,
    InvideoBranding: InvideoBrandingSchema,
    InvideoPosition: InvideoPositionSchema,
    InvideoTiming: InvideoTimingSchema,
    LanguageTag: LanguageTagSchema,
    LevelDetails: LevelDetailsSchema,
    LiveBroadcast: LiveBroadcastSchema,
    LiveBroadcastContentDetails: LiveBroadcastContentDetailsSchema,
    LiveBroadcastListResponse: LiveBroadcastListResponseSchema,
    LiveBroadcastMonetizationDetails: LiveBroadcastMonetizationDetailsSchema,
    LiveBroadcastSnippet: LiveBroadcastSnippetSchema,
    LiveBroadcastStatistics: LiveBroadcastStatisticsSchema,
    LiveBroadcastStatus: LiveBroadcastStatusSchema,
    LiveChatBan: LiveChatBanSchema,
    LiveChatBanSnippet: LiveChatBanSnippetSchema,
    LiveChatFanFundingEventDetails: LiveChatFanFundingEventDetailsSchema,
    LiveChatGiftMembershipReceivedDetails: LiveChatGiftMembershipReceivedDetailsSchema,
    LiveChatMemberMilestoneChatDetails: LiveChatMemberMilestoneChatDetailsSchema,
    LiveChatMembershipGiftingDetails: LiveChatMembershipGiftingDetailsSchema,
    LiveChatMessage: LiveChatMessageSchema,
    LiveChatMessageAuthorDetails: LiveChatMessageAuthorDetailsSchema,
    LiveChatMessageDeletedDetails: LiveChatMessageDeletedDetailsSchema,
    LiveChatMessageListResponse: LiveChatMessageListResponseSchema,
    LiveChatMessageRetractedDetails: LiveChatMessageRetractedDetailsSchema,
    LiveChatMessageSnippet: LiveChatMessageSnippetSchema,
    LiveChatModerator: LiveChatModeratorSchema,
    LiveChatModeratorListResponse: LiveChatModeratorListResponseSchema,
    LiveChatModeratorSnippet: LiveChatModeratorSnippetSchema,
    LiveChatNewSponsorDetails: LiveChatNewSponsorDetailsSchema,
    LiveChatPollDetails: LiveChatPollDetailsSchema,
    LiveChatPollDetailsPollMetadata: LiveChatPollDetailsPollMetadataSchema,
    LiveChatPollDetailsPollMetadataPollOption: LiveChatPollDetailsPollMetadataPollOptionSchema,
    LiveChatSuperChatDetails: LiveChatSuperChatDetailsSchema,
    LiveChatSuperStickerDetails: LiveChatSuperStickerDetailsSchema,
    LiveChatTextMessageDetails: LiveChatTextMessageDetailsSchema,
    LiveChatUserBannedMessageDetails: LiveChatUserBannedMessageDetailsSchema,
    LiveStream: LiveStreamSchema,
    LiveStreamConfigurationIssue: LiveStreamConfigurationIssueSchema,
    LiveStreamContentDetails: LiveStreamContentDetailsSchema,
    LiveStreamHealthStatus: LiveStreamHealthStatusSchema,
    LiveStreamListResponse: LiveStreamListResponseSchema,
    LiveStreamSnippet: LiveStreamSnippetSchema,
    LiveStreamStatus: LiveStreamStatusSchema,
    LocalizedProperty: LocalizedPropertySchema,
    LocalizedString: LocalizedStringSchema,
    Member: MemberSchema,
    MemberListResponse: MemberListResponseSchema,
    MemberSnippet: MemberSnippetSchema,
    MembershipsDetails: MembershipsDetailsSchema,
    MembershipsDuration: MembershipsDurationSchema,
    MembershipsDurationAtLevel: MembershipsDurationAtLevelSchema,
    MembershipsLevel: MembershipsLevelSchema,
    MembershipsLevelListResponse: MembershipsLevelListResponseSchema,
    MembershipsLevelSnippet: MembershipsLevelSnippetSchema,
    MonitorStreamInfo: MonitorStreamInfoSchema,
    PageInfo: PageInfoSchema,
    Playlist: PlaylistSchema,
    PlaylistContentDetails: PlaylistContentDetailsSchema,
    PlaylistImage: PlaylistImageSchema,
    PlaylistImageListResponse: PlaylistImageListResponseSchema,
    PlaylistImageSnippet: PlaylistImageSnippetSchema,
    PlaylistItem: PlaylistItemSchema,
    PlaylistItemContentDetails: PlaylistItemContentDetailsSchema,
    PlaylistItemListResponse: PlaylistItemListResponseSchema,
    PlaylistItemSnippet: PlaylistItemSnippetSchema,
    PlaylistItemStatus: PlaylistItemStatusSchema,
    PlaylistListResponse: PlaylistListResponseSchema,
    PlaylistLocalization: PlaylistLocalizationSchema,
    PlaylistPlayer: PlaylistPlayerSchema,
    PlaylistSnippet: PlaylistSnippetSchema,
    PlaylistStatus: PlaylistStatusSchema,
    PropertyValue: PropertyValueSchema,
    RelatedEntity: RelatedEntitySchema,
    ResourceId: ResourceIdSchema,
    SearchListResponse: SearchListResponseSchema,
    SearchResult: SearchResultSchema,
    SearchResultSnippet: SearchResultSnippetSchema,
    Subscription: SubscriptionSchema,
    SubscriptionContentDetails: SubscriptionContentDetailsSchema,
    SubscriptionListResponse: SubscriptionListResponseSchema,
    SubscriptionSnippet: SubscriptionSnippetSchema,
    SubscriptionSubscriberSnippet: SubscriptionSubscriberSnippetSchema,
    SuperChatEvent: SuperChatEventSchema,
    SuperChatEventListResponse: SuperChatEventListResponseSchema,
    SuperChatEventSnippet: SuperChatEventSnippetSchema,
    SuperStickerMetadata: SuperStickerMetadataSchema,
    TestItem: TestItemSchema,
    TestItemTestItemSnippet: TestItemTestItemSnippetSchema,
    ThirdPartyLink: ThirdPartyLinkSchema,
    ThirdPartyLinkListResponse: ThirdPartyLinkListResponseSchema,
    ThirdPartyLinkSnippet: ThirdPartyLinkSnippetSchema,
    ThirdPartyLinkStatus: ThirdPartyLinkStatusSchema,
    Thumbnail: ThumbnailSchema,
    ThumbnailDetails: ThumbnailDetailsSchema,
    ThumbnailSetResponse: ThumbnailSetResponseSchema,
    TokenPagination: TokenPaginationSchema,
    Video: VideoSchema,
    VideoAbuseReport: VideoAbuseReportSchema,
    VideoAbuseReportReason: VideoAbuseReportReasonSchema,
    VideoAbuseReportReasonListResponse: VideoAbuseReportReasonListResponseSchema,
    VideoAbuseReportReasonSnippet: VideoAbuseReportReasonSnippetSchema,
    VideoAbuseReportSecondaryReason: VideoAbuseReportSecondaryReasonSchema,
    VideoAgeGating: VideoAgeGatingSchema,
    VideoCategory: VideoCategorySchema,
    VideoCategoryListResponse: VideoCategoryListResponseSchema,
    VideoCategorySnippet: VideoCategorySnippetSchema,
    VideoContentDetails: VideoContentDetailsSchema,
    VideoContentDetailsRegionRestriction: VideoContentDetailsRegionRestrictionSchema,
    VideoFileDetails: VideoFileDetailsSchema,
    VideoFileDetailsAudioStream: VideoFileDetailsAudioStreamSchema,
    VideoFileDetailsVideoStream: VideoFileDetailsVideoStreamSchema,
    VideoGetRatingResponse: VideoGetRatingResponseSchema,
    VideoListResponse: VideoListResponseSchema,
    VideoLiveStreamingDetails: VideoLiveStreamingDetailsSchema,
    VideoLocalization: VideoLocalizationSchema,
    VideoMonetizationDetails: VideoMonetizationDetailsSchema,
    VideoPlayer: VideoPlayerSchema,
    VideoProcessingDetails: VideoProcessingDetailsSchema,
    VideoProcessingDetailsProcessingProgress: VideoProcessingDetailsProcessingProgressSchema,
    VideoProjectDetails: VideoProjectDetailsSchema,
    VideoRating: VideoRatingSchema,
    VideoRecordingDetails: VideoRecordingDetailsSchema,
    VideoSnippet: VideoSnippetSchema,
    VideoStatistics: VideoStatisticsSchema,
    VideoStatus: VideoStatusSchema,
    VideoSuggestions: VideoSuggestionsSchema,
    VideoSuggestionsTagSuggestion: VideoSuggestionsTagSuggestionSchema,
    VideoTopicDetails: VideoTopicDetailsSchema,
    WatchSettings: WatchSettingsSchema,
  })
  .post('/youtube/v3/abuseReports', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeAbuseReportsInsertQuery,
    body: 'AbuseReport',
    response: { 200: 'AbuseReport' },
    detail: {
      tags: ['abuseReports'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.abuseReports.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .get('/youtube/v3/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeActivitiesListQuery,
    response: { 200: 'ActivityListResponse' },
    detail: {
      tags: ['activities'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.activities.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .get('/youtube/v3/captions', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCaptionsListQuery,
    response: { 200: 'CaptionListResponse' },
    detail: {
      tags: ['captions'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.captions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .put('/youtube/v3/captions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCaptionsUpdateQuery,
    body: 'Caption',
    response: { 200: 'Caption' },
    detail: {
      tags: ['captions'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.captions.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/captions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCaptionsInsertQuery,
    body: 'Caption',
    response: { 200: 'Caption' },
    detail: {
      tags: ['captions'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.captions.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .delete('/youtube/v3/captions', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCaptionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['captions'],
      description: 'Deletes a resource.',
      operationId: 'youtube.captions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/captions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: YoutubeModel.youtubeCaptionsDownloadParams,
    query: YoutubeModel.youtubeCaptionsDownloadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['captions'],
      description: 'Downloads a caption track.',
      operationId: 'youtube.captions.download',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/channelBanners/insert', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeChannelBannersInsertQuery,
    body: 'ChannelBannerResource',
    response: { 200: 'ChannelBannerResource' },
    detail: {
      tags: ['channelBanners'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.channelBanners.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.upload'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.upload'],
        },
      ],
    },
  })
  .get('/youtube/v3/channelSections', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeChannelSectionsListQuery,
    response: { 200: 'ChannelSectionListResponse' },
    detail: {
      tags: ['channelSections'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.channelSections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .put('/youtube/v3/channelSections', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeChannelSectionsUpdateQuery,
    body: 'ChannelSection',
    response: { 200: 'ChannelSection' },
    detail: {
      tags: ['channelSections'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.channelSections.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/channelSections', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeChannelSectionsInsertQuery,
    body: 'ChannelSection',
    response: { 200: 'ChannelSection' },
    detail: {
      tags: ['channelSections'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.channelSections.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .delete('/youtube/v3/channelSections', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeChannelSectionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['channelSections'],
      description: 'Deletes a resource.',
      operationId: 'youtube.channelSections.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeChannelsListQuery,
    response: { 200: 'ChannelListResponse' },
    detail: {
      tags: ['channels'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.channels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner-channel-audit'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner-channel-audit'],
        },
      ],
    },
  })
  .put('/youtube/v3/channels', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeChannelsUpdateQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['channels'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.channels.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/commentThreads', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentThreadsListQuery,
    response: { 200: 'CommentThreadListResponse' },
    detail: {
      tags: ['commentThreads'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.commentThreads.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .put('/youtube/v3/commentThreads', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeYoutubeV3UpdateCommentThreadsQuery,
    body: 'CommentThread',
    response: { 200: 'CommentThread' },
    detail: {
      tags: ['youtube'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.youtube.v3.updateCommentThreads',
    },
  })
  .post('/youtube/v3/commentThreads', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentThreadsInsertQuery,
    body: 'CommentThread',
    response: { 200: 'CommentThread' },
    detail: {
      tags: ['commentThreads'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.commentThreads.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .get('/youtube/v3/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentsListQuery,
    response: { 200: 'CommentListResponse' },
    detail: {
      tags: ['comments'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.comments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .put('/youtube/v3/comments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentsUpdateQuery,
    body: 'Comment',
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.comments.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/comments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentsInsertQuery,
    body: 'Comment',
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.comments.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .delete('/youtube/v3/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      description: 'Deletes a resource.',
      operationId: 'youtube.comments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/comments/markAsSpam', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentsMarkAsSpamQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      description:
        "Expresses the caller's opinion that one or more comments should be flagged as spam.",
      operationId: 'youtube.comments.markAsSpam',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/comments/setModerationStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeCommentsSetModerationStatusQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      description: 'Sets the moderation status of one or more comments.',
      operationId: 'youtube.comments.setModerationStatus',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .get('/youtube/v3/i18nLanguages', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeI18nLanguagesListQuery,
    response: { 200: 'I18nLanguageListResponse' },
    detail: {
      tags: ['i18nLanguages'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.i18nLanguages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/i18nRegions', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeI18nRegionsListQuery,
    response: { 200: 'I18nRegionListResponse' },
    detail: {
      tags: ['i18nRegions'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.i18nRegions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/liveBroadcasts', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveBroadcastsListQuery,
    response: { 200: 'LiveBroadcastListResponse' },
    detail: {
      tags: ['liveBroadcasts'],
      description: 'Retrieve the list of broadcasts associated with the given channel.',
      operationId: 'youtube.liveBroadcasts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .put('/youtube/v3/liveBroadcasts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveBroadcastsUpdateQuery,
    body: 'LiveBroadcast',
    response: { 200: 'LiveBroadcast' },
    detail: {
      tags: ['liveBroadcasts'],
      description: 'Updates an existing broadcast for the authenticated user.',
      operationId: 'youtube.liveBroadcasts.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveBroadcasts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveBroadcastsInsertQuery,
    body: 'LiveBroadcast',
    response: { 200: 'LiveBroadcast' },
    detail: {
      tags: ['liveBroadcasts'],
      description: 'Inserts a new stream for the authenticated user.',
      operationId: 'youtube.liveBroadcasts.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .delete('/youtube/v3/liveBroadcasts', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveBroadcastsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['liveBroadcasts'],
      description: 'Delete a given broadcast.',
      operationId: 'youtube.liveBroadcasts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveBroadcasts/bind', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveBroadcastsBindQuery,
    response: { 200: 'LiveBroadcast' },
    detail: {
      tags: ['liveBroadcasts'],
      description: 'Bind a broadcast to a stream.',
      operationId: 'youtube.liveBroadcasts.bind',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveBroadcasts/cuepoint', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveBroadcastsInsertCuepointQuery,
    body: 'Cuepoint',
    response: { 200: 'Cuepoint' },
    detail: {
      tags: ['liveBroadcasts'],
      description: 'Insert cuepoints in a broadcast',
      operationId: 'youtube.liveBroadcasts.insertCuepoint',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveBroadcasts/transition', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveBroadcastsTransitionQuery,
    response: { 200: 'LiveBroadcast' },
    detail: {
      tags: ['liveBroadcasts'],
      description: 'Transition a broadcast to a given status.',
      operationId: 'youtube.liveBroadcasts.transition',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveChat/bans', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatBansInsertQuery,
    body: 'LiveChatBan',
    response: { 200: 'LiveChatBan' },
    detail: {
      tags: ['liveChatBans'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.liveChatBans.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .delete('/youtube/v3/liveChat/bans', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatBansDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['liveChatBans'],
      description: 'Deletes a chat ban.',
      operationId: 'youtube.liveChatBans.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .get('/youtube/v3/liveChat/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatMessagesListQuery,
    response: { 200: 'LiveChatMessageListResponse' },
    detail: {
      tags: ['liveChatMessages'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.liveChatMessages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveChat/messages', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatMessagesInsertQuery,
    body: 'LiveChatMessage',
    response: { 200: 'LiveChatMessage' },
    detail: {
      tags: ['liveChatMessages'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.liveChatMessages.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .delete('/youtube/v3/liveChat/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatMessagesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['liveChatMessages'],
      description: 'Deletes a chat message.',
      operationId: 'youtube.liveChatMessages.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .get('/youtube/v3/liveChat/moderators', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatModeratorsListQuery,
    response: { 200: 'LiveChatModeratorListResponse' },
    detail: {
      tags: ['liveChatModerators'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.liveChatModerators.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveChat/moderators', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatModeratorsInsertQuery,
    body: 'LiveChatModerator',
    response: { 200: 'LiveChatModerator' },
    detail: {
      tags: ['liveChatModerators'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.liveChatModerators.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .delete('/youtube/v3/liveChat/moderators', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveChatModeratorsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['liveChatModerators'],
      description: 'Deletes a chat moderator.',
      operationId: 'youtube.liveChatModerators.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .get('/youtube/v3/liveStreams', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveStreamsListQuery,
    response: { 200: 'LiveStreamListResponse' },
    detail: {
      tags: ['liveStreams'],
      description: 'Retrieve the list of streams associated with the given channel. --',
      operationId: 'youtube.liveStreams.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .put('/youtube/v3/liveStreams', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveStreamsUpdateQuery,
    body: 'LiveStream',
    response: { 200: 'LiveStream' },
    detail: {
      tags: ['liveStreams'],
      description: 'Updates an existing stream for the authenticated user.',
      operationId: 'youtube.liveStreams.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .post('/youtube/v3/liveStreams', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveStreamsInsertQuery,
    body: 'LiveStream',
    response: { 200: 'LiveStream' },
    detail: {
      tags: ['liveStreams'],
      description: 'Inserts a new stream for the authenticated user.',
      operationId: 'youtube.liveStreams.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .delete('/youtube/v3/liveStreams', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeLiveStreamsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['liveStreams'],
      description: 'Deletes an existing stream for the authenticated user.',
      operationId: 'youtube.liveStreams.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
    },
  })
  .get('/youtube/v3/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeMembersListQuery,
    response: { 200: 'MemberListResponse' },
    detail: {
      tags: ['members'],
      description: 'Retrieves a list of members that match the request criteria for a channel.',
      operationId: 'youtube.members.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
        },
      ],
    },
  })
  .get('/youtube/v3/membershipsLevels', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeMembershipsLevelsListQuery,
    response: { 200: 'MembershipsLevelListResponse' },
    detail: {
      tags: ['membershipsLevels'],
      description: 'Retrieves a list of all pricing levels offered by a creator to the fans.',
      operationId: 'youtube.membershipsLevels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
        },
      ],
    },
  })
  .get('/youtube/v3/playlistImages', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistImagesListQuery,
    response: { 200: 'PlaylistImageListResponse' },
    detail: {
      tags: ['playlistImages'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.playlistImages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .put('/youtube/v3/playlistImages', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistImagesUpdateQuery,
    body: 'PlaylistImage',
    response: { 200: 'PlaylistImage' },
    detail: {
      tags: ['playlistImages'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.playlistImages.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/playlistImages', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistImagesInsertQuery,
    body: 'PlaylistImage',
    response: { 200: 'PlaylistImage' },
    detail: {
      tags: ['playlistImages'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlistImages.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .delete('/youtube/v3/playlistImages', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistImagesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['playlistImages'],
      description: 'Deletes a resource.',
      operationId: 'youtube.playlistImages.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/playlistItems', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistItemsListQuery,
    response: { 200: 'PlaylistItemListResponse' },
    detail: {
      tags: ['playlistItems'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.playlistItems.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .put('/youtube/v3/playlistItems', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistItemsUpdateQuery,
    body: 'PlaylistItem',
    response: { 200: 'PlaylistItem' },
    detail: {
      tags: ['playlistItems'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.playlistItems.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/playlistItems', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistItemsInsertQuery,
    body: 'PlaylistItem',
    response: { 200: 'PlaylistItem' },
    detail: {
      tags: ['playlistItems'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlistItems.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .delete('/youtube/v3/playlistItems', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistItemsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['playlistItems'],
      description: 'Deletes a resource.',
      operationId: 'youtube.playlistItems.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistsListQuery,
    response: { 200: 'PlaylistListResponse' },
    detail: {
      tags: ['playlists'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.playlists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .put('/youtube/v3/playlists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistsUpdateQuery,
    body: 'Playlist',
    response: { 200: 'Playlist' },
    detail: {
      tags: ['playlists'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.playlists.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/playlists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistsInsertQuery,
    body: 'Playlist',
    response: { 200: 'Playlist' },
    detail: {
      tags: ['playlists'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlists.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .delete('/youtube/v3/playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubePlaylistsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['playlists'],
      description: 'Deletes a resource.',
      operationId: 'youtube.playlists.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeSearchListQuery,
    response: { 200: 'SearchListResponse' },
    detail: {
      tags: ['search'],
      description: 'Retrieves a list of search resources',
      operationId: 'youtube.search.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeSubscriptionsListQuery,
    response: { 200: 'SubscriptionListResponse' },
    detail: {
      tags: ['subscriptions'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/subscriptions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeSubscriptionsInsertQuery,
    body: 'Subscription',
    response: { 200: 'Subscription' },
    detail: {
      tags: ['subscriptions'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.subscriptions.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .delete('/youtube/v3/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeSubscriptionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['subscriptions'],
      description: 'Deletes a resource.',
      operationId: 'youtube.subscriptions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/superChatEvents', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeSuperChatEventsListQuery,
    response: { 200: 'SuperChatEventListResponse' },
    detail: {
      tags: ['superChatEvents'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.superChatEvents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .post('/youtube/v3/tests', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeTestsInsertQuery,
    body: 'TestItem',
    response: { 200: 'TestItem' },
    detail: {
      tags: ['tests'],
      description: 'POST method.',
      operationId: 'youtube.tests.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .get('/youtube/v3/thirdPartyLinks', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeThirdPartyLinksListQuery,
    response: { 200: 'ThirdPartyLinkListResponse' },
    detail: {
      tags: ['thirdPartyLinks'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.thirdPartyLinks.list',
    },
  })
  .put('/youtube/v3/thirdPartyLinks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeThirdPartyLinksUpdateQuery,
    body: 'ThirdPartyLink',
    response: { 200: 'ThirdPartyLink' },
    detail: {
      tags: ['thirdPartyLinks'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.thirdPartyLinks.update',
    },
  })
  .post('/youtube/v3/thirdPartyLinks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeThirdPartyLinksInsertQuery,
    body: 'ThirdPartyLink',
    response: { 200: 'ThirdPartyLink' },
    detail: {
      tags: ['thirdPartyLinks'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.thirdPartyLinks.insert',
    },
  })
  .delete('/youtube/v3/thirdPartyLinks', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeThirdPartyLinksDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['thirdPartyLinks'],
      description: 'Deletes a resource.',
      operationId: 'youtube.thirdPartyLinks.delete',
    },
  })
  .post('/youtube/v3/thumbnails/set', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeThumbnailsSetQuery,
    response: { 200: 'ThumbnailSetResponse' },
    detail: {
      tags: ['thumbnails'],
      description:
        "As this is not an insert in a strict sense (it supports uploading/setting of a thumbnail for multiple videos, which doesn't result in creation of a single resource), I use a custom verb here.",
      operationId: 'youtube.thumbnails.set',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.upload'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.upload'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/videoAbuseReportReasons', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideoAbuseReportReasonsListQuery,
    response: { 200: 'VideoAbuseReportReasonListResponse' },
    detail: {
      tags: ['videoAbuseReportReasons'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.videoAbuseReportReasons.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
    },
  })
  .get('/youtube/v3/videoCategories', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideoCategoriesListQuery,
    response: { 200: 'VideoCategoryListResponse' },
    detail: {
      tags: ['videoCategories'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.videoCategories.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideosListQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['videos'],
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.videos.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .put('/youtube/v3/videos', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideosUpdateQuery,
    body: 'Video',
    response: { 200: 'Video' },
    detail: {
      tags: ['videos'],
      description: 'Updates an existing resource.',
      operationId: 'youtube.videos.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/videos', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideosInsertQuery,
    body: 'Video',
    response: { 200: 'Video' },
    detail: {
      tags: ['videos'],
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.videos.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.upload'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.upload'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .delete('/youtube/v3/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideosDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['videos'],
      description: 'Deletes a resource.',
      operationId: 'youtube.videos.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .get('/youtube/v3/videos/getRating', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideosGetRatingQuery,
    response: { 200: 'VideoGetRatingResponse' },
    detail: {
      tags: ['videos'],
      description:
        'Retrieves the ratings that the authorized user gave to a list of specified videos.',
      operationId: 'youtube.videos.getRating',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/videos/rate', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideosRateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['videos'],
      description: 'Adds a like or dislike rating to a video or removes a rating from a video.',
      operationId: 'youtube.videos.rate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/videos/reportAbuse', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeVideosReportAbuseQuery,
    body: 'VideoAbuseReport',
    response: { 200: t.Void() },
    detail: {
      tags: ['videos'],
      description: 'Report abuse for a video.',
      operationId: 'youtube.videos.reportAbuse',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/watermarks/set', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeWatermarksSetQuery,
    body: 'InvideoBranding',
    response: { 200: t.Void() },
    detail: {
      tags: ['watermarks'],
      description: 'Allows upload of watermark image and setting it for a channel.',
      operationId: 'youtube.watermarks.set',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.upload'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.upload'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
  .post('/youtube/v3/watermarks/unset', ({ query }) => { throw new Error('Not implemented') }, {
    query: YoutubeModel.youtubeWatermarksUnsetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['watermarks'],
      description: 'Allows removal of channel watermark.',
      operationId: 'youtube.watermarks.unset',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
    },
  })
