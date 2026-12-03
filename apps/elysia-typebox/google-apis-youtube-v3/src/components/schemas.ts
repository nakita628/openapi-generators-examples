import { t } from 'elysia'

export const AbuseTypeSchema = t.Object({ id: t.Optional(t.String()) })

export const EntitySchema = t.Object({
  id: t.Optional(t.String()),
  typeId: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const RelatedEntitySchema = t.Object({ entity: t.Optional(EntitySchema) })

export const AbuseReportSchema = t.Object({
  abuseTypes: t.Optional(t.Array(AbuseTypeSchema)),
  description: t.Optional(t.String()),
  relatedEntities: t.Optional(t.Array(RelatedEntitySchema)),
  subject: t.Optional(EntitySchema),
})

export const AccessPolicySchema = t.Object(
  {
    allowed: t.Optional(
      t.Boolean({
        description:
          'The value of allowed indicates whether the access to the policy is allowed or denied by default.',
      }),
    ),
    exception: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of region codes that identify countries where the default policy do not apply.',
      }),
    ),
  },
  { description: 'Rights management policy for YouTube resources.' },
)

export const ResourceIdSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'The type of the API resource.' })),
    playlistId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.',
      }),
    ),
    videoId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.',
      }),
    ),
  },
  { description: 'A resource id is a generic reference that points to another YouTube resource.' },
)

export const ActivityContentDetailsBulletinSchema = t.Object(
  { resourceId: t.Optional(ResourceIdSchema) },
  { description: 'Details about a channel bulletin post.' },
)

export const ActivityContentDetailsChannelItemSchema = t.Object(
  { resourceId: t.Optional(ResourceIdSchema) },
  { description: 'Details about a resource which was added to a channel.' },
)

export const ActivityContentDetailsCommentSchema = t.Object(
  { resourceId: t.Optional(ResourceIdSchema) },
  { description: 'Information about a resource that received a comment.' },
)

export const ActivityContentDetailsFavoriteSchema = t.Object(
  { resourceId: t.Optional(ResourceIdSchema) },
  { description: 'Information about a video that was marked as a favorite video.' },
)

export const ActivityContentDetailsLikeSchema = t.Object(
  { resourceId: t.Optional(ResourceIdSchema) },
  { description: 'Information about a resource that received a positive (like) rating.' },
)

export const ActivityContentDetailsPlaylistItemSchema = t.Object(
  {
    playlistId: t.Optional(
      t.String({ description: 'The value that YouTube uses to uniquely identify the playlist.' }),
    ),
    playlistItemId: t.Optional(t.String({ description: 'ID of the item within the playlist.' })),
    resourceId: t.Optional(ResourceIdSchema),
  },
  { description: 'Information about a new playlist item.' },
)

export const ActivityContentDetailsPromotedItemSchema = t.Object(
  {
    adTag: t.Optional(
      t.String({ description: 'The URL the client should fetch to request a promoted item.' }),
    ),
    clickTrackingUrl: t.Optional(
      t.String({
        description:
          'The URL the client should ping to indicate that the user clicked through on this promoted item.',
      }),
    ),
    creativeViewUrl: t.Optional(
      t.String({
        description:
          'The URL the client should ping to indicate that the user was shown this promoted item.',
      }),
    ),
    ctaType: t.Optional(
      t.UnionEnum(['ctaTypeUnspecified', 'visitAdvertiserSite'], {
        description:
          'The type of call-to-action, a message to the user indicating action that can be taken.',
        default: undefined,
      }),
    ),
    customCtaButtonText: t.Optional(
      t.String({
        description:
          'The custom call-to-action button text. If specified, it will override the default button text for the cta_type.',
      }),
    ),
    descriptionText: t.Optional(
      t.String({ description: 'The text description to accompany the promoted item.' }),
    ),
    destinationUrl: t.Optional(
      t.String({
        description:
          "The URL the client should direct the user to, if the user chooses to visit the advertiser's website.",
      }),
    ),
    forecastingUrl: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of forecasting URLs. The client should ping all of these URLs when a promoted item is not available, to indicate that a promoted item could have been shown.',
      }),
    ),
    impressionUrl: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of impression URLs. The client should ping all of these URLs to indicate that the user was shown this promoted item.',
      }),
    ),
    videoId: t.Optional(
      t.String({
        description: 'The ID that YouTube uses to uniquely identify the promoted video.',
      }),
    ),
  },
  { description: 'Details about a resource which is being promoted.' },
)

export const ActivityContentDetailsRecommendationSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(['reasonUnspecified', 'videoFavorited', 'videoLiked', 'videoWatched'], {
        description: 'The reason that the resource is recommended to the user.',
        default: undefined,
      }),
    ),
    resourceId: t.Optional(ResourceIdSchema),
    seedResourceId: t.Optional(ResourceIdSchema),
  },
  { description: 'Information that identifies the recommended resource.' },
)

export const ActivityContentDetailsSocialSchema = t.Object(
  {
    author: t.Optional(t.String({ description: 'The author of the social network post.' })),
    imageUrl: t.Optional(t.String({ description: "An image of the post's author." })),
    referenceUrl: t.Optional(t.String({ description: 'The URL of the social network post.' })),
    resourceId: t.Optional(ResourceIdSchema),
    type: t.Optional(
      t.UnionEnum(['unspecified', 'googlePlus', 'facebook', 'twitter'], {
        description: 'The name of the social network.',
        default: undefined,
      }),
    ),
  },
  { description: 'Details about a social network post.' },
)

export const ActivityContentDetailsSubscriptionSchema = t.Object(
  { resourceId: t.Optional(ResourceIdSchema) },
  { description: 'Information about a channel that a user subscribed to.' },
)

export const ActivityContentDetailsUploadSchema = t.Object(
  {
    videoId: t.Optional(
      t.String({
        description: 'The ID that YouTube uses to uniquely identify the uploaded video.',
      }),
    ),
  },
  { description: 'Information about the uploaded video.' },
)

export const ActivityContentDetailsSchema = t.Object(
  {
    bulletin: t.Optional(ActivityContentDetailsBulletinSchema),
    channelItem: t.Optional(ActivityContentDetailsChannelItemSchema),
    comment: t.Optional(ActivityContentDetailsCommentSchema),
    favorite: t.Optional(ActivityContentDetailsFavoriteSchema),
    like: t.Optional(ActivityContentDetailsLikeSchema),
    playlistItem: t.Optional(ActivityContentDetailsPlaylistItemSchema),
    promotedItem: t.Optional(ActivityContentDetailsPromotedItemSchema),
    recommendation: t.Optional(ActivityContentDetailsRecommendationSchema),
    social: t.Optional(ActivityContentDetailsSocialSchema),
    subscription: t.Optional(ActivityContentDetailsSubscriptionSchema),
    upload: t.Optional(ActivityContentDetailsUploadSchema),
  },
  {
    description:
      'Details about the content of an activity: the video that was shared, the channel that was subscribed to, etc.',
  },
)

export const ThumbnailSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: '(Optional) Height of the thumbnail image.',
      }),
    ),
    url: t.Optional(t.String({ description: "The thumbnail image's URL." })),
    width: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: '(Optional) Width of the thumbnail image.',
      }),
    ),
  },
  { description: 'A thumbnail is an image representing a YouTube resource.' },
)

export const ThumbnailDetailsSchema = t.Object(
  {
    high: t.Optional(ThumbnailSchema),
    maxres: t.Optional(ThumbnailSchema),
    medium: t.Optional(ThumbnailSchema),
    standard: t.Optional(ThumbnailSchema),
  },
  { description: 'Internal representation of thumbnails for a YouTube resource.' },
)

export const ActivitySnippetSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel associated with the activity.',
      }),
    ),
    channelTitle: t.Optional(
      t.String({ description: 'Channel title for the channel responsible for this activity' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the resource primarily associated with the activity. @mutable youtube.activities.insert',
      }),
    ),
    groupId: t.Optional(
      t.String({
        description:
          "The group ID associated with the activity. A group ID identifies user events that are associated with the same user and resource. For example, if a user rates a video and marks the same video as a favorite, the entries for those events would have the same group ID in the user's activity feed. In your user interface, you can avoid repetition by grouping events with the same groupId value.",
      }),
    ),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time that the video was uploaded.' }),
    ),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(
      t.String({
        description: 'The title of the resource primarily associated with the activity.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'typeUnspecified',
          'upload',
          'like',
          'favorite',
          'comment',
          'subscription',
          'playlistItem',
          'recommendation',
          'bulletin',
          'social',
          'channelItem',
          'promotedItem',
        ],
        { description: 'The type of activity that the resource describes.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Basic details about an activity, including title, description, thumbnails, activity type and group. Next ID: 12',
  },
)

export const ActivitySchema = t.Object(
  {
    contentDetails: t.Optional(ActivityContentDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the activity.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#activity".',
        default: 'youtube#activity',
      }),
    ),
    snippet: t.Optional(ActivitySnippetSchema),
  },
  {
    description:
      'An *activity* resource contains information about an action that a particular channel, or user, has taken on YouTube.The actions reported in activity feeds include rating a video, sharing a video, marking a video as a favorite, commenting on a video, uploading a video, and so forth. Each activity resource identifies the type of action, the channel associated with the action, and the resource(s) associated with the action, such as the video that was rated or uploaded.',
  },
)

export const PageInfoSchema = t.Object(
  {
    resultsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of results included in the API response.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of results in the result set.',
      }),
    ),
  },
  {
    description:
      'Paging details for lists of resources, including total number of items available and number of resources returned in a single page.',
  },
)

export const TokenPaginationSchema = t.Object(
  {},
  { description: 'Stub token pagination template to suppress results.' },
)

export const ActivityListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(t.Array(ActivitySchema)),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#activityListResponse".',
      default: 'youtube#activityListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const CaptionSnippetSchema = t.Object(
  {
    audioTrackType: t.Optional(
      t.UnionEnum(['unknown', 'primary', 'commentary', 'descriptive'], {
        description: 'The type of audio track associated with the caption track.',
        default: undefined,
      }),
    ),
    failureReason: t.Optional(
      t.UnionEnum(['unknownFormat', 'unsupportedFormat', 'processingFailed'], {
        description:
          "The reason that YouTube failed to process the caption track. This property is only present if the state property's value is failed.",
        default: undefined,
      }),
    ),
    isAutoSynced: t.Optional(
      t.Boolean({
        description:
          'Indicates whether YouTube synchronized the caption track to the audio track in the video. The value will be true if a sync was explicitly requested when the caption track was uploaded. For example, when calling the captions.insert or captions.update methods, you can set the sync parameter to true to instruct YouTube to sync the uploaded track to the video. If the value is false, YouTube uses the time codes in the uploaded caption track to determine when to display captions.',
      }),
    ),
    isCC: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is false.',
      }),
    ),
    isDraft: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the caption track is a draft. If the value is true, then the track is not publicly visible. The default value is false. @mutable youtube.captions.insert youtube.captions.update',
      }),
    ),
    isEasyReader: t.Optional(
      t.Boolean({
        description:
          'Indicates whether caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is false.',
      }),
    ),
    isLarge: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the caption track uses large text for the vision-impaired. The default value is false.',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The language of the caption track. The property value is a BCP-47 language tag.',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({ description: 'The date and time when the caption track was last updated.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the caption track. The name is intended to be visible to the user as an option during playback.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['serving', 'syncing', 'failed'], {
        description: "The caption track's status.",
        default: undefined,
      }),
    ),
    trackKind: t.Optional(
      t.UnionEnum(['standard', 'ASR', 'forced'], {
        description: "The caption track's type.",
        default: undefined,
      }),
    ),
    videoId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the video associated with the caption track. @mutable youtube.captions.insert',
      }),
    ),
  },
  { description: 'Basic details about a caption track, such as its language and name.' },
)

export const CaptionSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the caption track.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#caption".',
        default: 'youtube#caption',
      }),
    ),
    snippet: t.Optional(CaptionSnippetSchema),
  },
  {
    description:
      'A *caption* resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.',
  },
)

export const CaptionListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(CaptionSchema, { description: 'A list of captions that match the request criteria.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#captionListResponse".',
      default: 'youtube#captionListResponse',
    }),
  ),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const IngestionInfoSchema = t.Object(
  {
    backupIngestionAddress: t.Optional(
      t.String({
        description:
          'The backup ingestion URL that you should use to stream video to YouTube. You have the option of simultaneously streaming the content that you are sending to the ingestionAddress to this URL.',
      }),
    ),
    ingestionAddress: t.Optional(
      t.String({
        description:
          'The primary ingestion URL that you should use to stream video to YouTube. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or you may need to concatenate them in the following format: *STREAM_URL/STREAM_NAME* ',
      }),
    ),
    rtmpsBackupIngestionAddress: t.Optional(
      t.String({
        description:
          'This ingestion url may be used instead of backupIngestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
      }),
    ),
    rtmpsIngestionAddress: t.Optional(
      t.String({
        description:
          'This ingestion url may be used instead of ingestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
      }),
    ),
    streamName: t.Optional(
      t.String({ description: 'The stream name that YouTube assigns to the video stream.' }),
    ),
  },
  { description: 'Describes information necessary for ingesting an RTMP, HTTP, or SRT stream.' },
)

export const CdnSettingsSchema = t.Object(
  {
    format: t.Optional(
      t.String({
        description: 'The format of the video stream that you are sending to Youtube. ',
        deprecated: true,
      }),
    ),
    frameRate: t.Optional(
      t.UnionEnum(['30fps', '60fps', 'variable'], {
        description: 'The frame rate of the inbound video data.',
        default: undefined,
      }),
    ),
    ingestionInfo: t.Optional(IngestionInfoSchema),
    ingestionType: t.Optional(
      t.UnionEnum(['rtmp', 'dash', 'webrtc', 'hls'], {
        description: ' The method or protocol used to transmit the video stream.',
        default: undefined,
      }),
    ),
    resolution: t.Optional(
      t.UnionEnum(['240p', '360p', '480p', '720p', '1080p', '1440p', '2160p', 'variable'], {
        description: 'The resolution of the inbound video data.',
        default: undefined,
      }),
    ),
  },
  { description: 'Brief description of the live stream cdn settings.' },
)

export const ChannelAuditDetailsSchema = t.Object(
  {
    communityGuidelinesGoodStanding: t.Optional(
      t.Boolean({ description: 'Whether or not the channel respects the community guidelines.' }),
    ),
    contentIdClaimsGoodStanding: t.Optional(
      t.Boolean({ description: 'Whether or not the channel has any unresolved claims.' }),
    ),
    copyrightStrikesGoodStanding: t.Optional(
      t.Boolean({ description: 'Whether or not the channel has any copyright strikes.' }),
    ),
  },
  {
    description:
      'The auditDetails object encapsulates channel data that is relevant for YouTube Partners during the audit process.',
  },
)

export const ChannelSettingsSchema = t.Object(
  {
    country: t.Optional(t.String({ description: 'The country of the channel.' })),
    defaultLanguage: t.Optional(t.String()),
    defaultTab: t.Optional(
      t.String({
        description: 'Which content tab users should see when viewing the channel.',
        deprecated: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Specifies the channel description.' })),
    featuredChannelsTitle: t.Optional(
      t.String({ description: 'Title for the featured channels tab.', deprecated: true }),
    ),
    featuredChannelsUrls: t.Optional(
      t.Array(t.String(), { description: 'The list of featured channels.', deprecated: true }),
    ),
    keywords: t.Optional(
      t.String({ description: 'Lists keywords associated with the channel, comma-separated.' }),
    ),
    moderateComments: t.Optional(
      t.Boolean({
        description:
          'Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.',
      }),
    ),
    profileColor: t.Optional(
      t.String({
        description: 'A prominent color that can be rendered on this channel page.',
        deprecated: true,
      }),
    ),
    showBrowseView: t.Optional(
      t.Boolean({
        description: 'Whether the tab to browse the videos should be displayed.',
        deprecated: true,
      }),
    ),
    showRelatedChannels: t.Optional(
      t.Boolean({ description: 'Whether related channels should be proposed.', deprecated: true }),
    ),
    title: t.Optional(t.String({ description: 'Specifies the channel title.' })),
    trackingAnalyticsAccountId: t.Optional(
      t.String({
        description:
          'The ID for a Google Analytics account to track and measure traffic to the channels.',
      }),
    ),
    unsubscribedTrailer: t.Optional(
      t.String({ description: 'The trailer of the channel, for users that are not subscribers.' }),
    ),
  },
  { description: 'Branding properties for the channel view.' },
)

export const PropertyValueSchema = t.Object(
  {
    property: t.Optional(t.String({ description: 'A property.' })),
    value: t.Optional(t.String({ description: "The property's value." })),
  },
  { description: 'A pair Property / Value.' },
)

export const LanguageTagSchema = t.Object({ value: t.Optional(t.String()) })

export const LocalizedStringSchema = t.Object({
  language: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const LocalizedPropertySchema = t.Object({
  defaultLanguage: t.Optional(LanguageTagSchema),
  localized: t.Optional(t.Array(LocalizedStringSchema)),
})

export const ImageSettingsSchema = t.Object(
  {
    backgroundImageUrl: t.Optional(LocalizedPropertySchema),
    bannerExternalUrl: t.Optional(
      t.String({
        description:
          'This is generated when a ChannelBanner.Insert request has succeeded for the given channel.',
      }),
    ),
    bannerImageUrl: t.Optional(
      t.String({ description: 'Banner image. Desktop size (1060x175).', deprecated: true }),
    ),
    bannerMobileExtraHdImageUrl: t.Optional(
      t.String({
        description: 'Banner image. Mobile size high resolution (1440x395).',
        deprecated: true,
      }),
    ),
    bannerMobileHdImageUrl: t.Optional(
      t.String({
        description: 'Banner image. Mobile size high resolution (1280x360).',
        deprecated: true,
      }),
    ),
    bannerMobileImageUrl: t.Optional(
      t.String({ description: 'Banner image. Mobile size (640x175).', deprecated: true }),
    ),
    bannerMobileLowImageUrl: t.Optional(
      t.String({
        description: 'Banner image. Mobile size low resolution (320x88).',
        deprecated: true,
      }),
    ),
    bannerMobileMediumHdImageUrl: t.Optional(
      t.String({
        description: 'Banner image. Mobile size medium/high resolution (960x263).',
        deprecated: true,
      }),
    ),
    bannerTabletExtraHdImageUrl: t.Optional(
      t.String({
        description: 'Banner image. Tablet size extra high resolution (2560x424).',
        deprecated: true,
      }),
    ),
    bannerTabletHdImageUrl: t.Optional(
      t.String({
        description: 'Banner image. Tablet size high resolution (2276x377).',
        deprecated: true,
      }),
    ),
    bannerTabletImageUrl: t.Optional(
      t.String({ description: 'Banner image. Tablet size (1707x283).', deprecated: true }),
    ),
    bannerTabletLowImageUrl: t.Optional(
      t.String({
        description: 'Banner image. Tablet size low resolution (1138x188).',
        deprecated: true,
      }),
    ),
    bannerTvHighImageUrl: t.Optional(
      t.String({
        description: 'Banner image. TV size high resolution (1920x1080).',
        deprecated: true,
      }),
    ),
    bannerTvImageUrl: t.Optional(
      t.String({
        description: 'Banner image. TV size extra high resolution (2120x1192).',
        deprecated: true,
      }),
    ),
    bannerTvLowImageUrl: t.Optional(
      t.String({
        description: 'Banner image. TV size low resolution (854x480).',
        deprecated: true,
      }),
    ),
    bannerTvMediumImageUrl: t.Optional(
      t.String({
        description: 'Banner image. TV size medium resolution (1280x720).',
        deprecated: true,
      }),
    ),
    largeBrandedBannerImageImapScript: t.Optional(LocalizedPropertySchema),
    largeBrandedBannerImageUrl: t.Optional(LocalizedPropertySchema),
    smallBrandedBannerImageImapScript: t.Optional(LocalizedPropertySchema),
    smallBrandedBannerImageUrl: t.Optional(LocalizedPropertySchema),
    trackingImageUrl: t.Optional(
      t.String({
        description:
          'The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.',
        deprecated: true,
      }),
    ),
    watchIconImageUrl: t.Optional(t.String({ deprecated: true })),
  },
  { description: 'Branding properties for images associated with the channel.' },
)

export const WatchSettingsSchema = t.Object(
  {
    backgroundColor: t.Optional(
      t.String({ description: "The text color for the video watch page's branded area." }),
    ),
    featuredPlaylistId: t.Optional(
      t.String({
        description:
          'An ID that uniquely identifies a playlist that displays next to the video player.',
      }),
    ),
    textColor: t.Optional(
      t.String({ description: "The background color for the video watch page's branded area." }),
    ),
  },
  { description: 'Branding properties for the watch. All deprecated.' },
)

export const ChannelBrandingSettingsSchema = t.Object(
  {
    channel: t.Optional(ChannelSettingsSchema),
    hints: t.Optional(
      t.Array(PropertyValueSchema, {
        description: 'Additional experimental branding properties.',
        deprecated: true,
      }),
    ),
    image: t.Optional(ImageSettingsSchema),
    watch: t.Optional(WatchSettingsSchema),
  },
  { description: 'Branding properties of a YouTube channel.' },
)

export const ChannelContentDetailsSchema = t.Object(
  {
    relatedPlaylists: t.Optional(
      t.Object({
        favorites: t.Optional(
          t.String({
            description:
              'The ID of the playlist that contains the channel"s favorite videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          }),
        ),
        likes: t.Optional(
          t.String({
            description:
              'The ID of the playlist that contains the channel"s liked videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
          }),
        ),
        uploads: t.Optional(
          t.String({
            description:
              'The ID of the playlist that contains the channel"s uploaded videos. Use the videos.insert method to upload new videos and the videos.delete method to delete previously uploaded videos.',
          }),
        ),
        watchHistory: t.Optional(
          t.String({
            description:
              'The ID of the playlist that contains the channel"s watch history. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          }),
        ),
        watchLater: t.Optional(
          t.String({
            description:
              'The ID of the playlist that contains the channel"s watch later playlist. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          }),
        ),
      }),
    ),
  },
  { description: 'Details about the content of a channel.' },
)

export const ChannelContentOwnerDetailsSchema = t.Object(
  {
    contentOwner: t.Optional(
      t.String({ description: 'The ID of the content owner linked to the channel.' }),
    ),
    timeLinked: t.Optional(
      t.Date({
        description: 'The date and time when the channel was linked to the content owner.',
      }),
    ),
  },
  {
    description:
      'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
  },
)

export const ChannelConversionPingSchema = t.Object(
  {
    context: t.Optional(
      t.UnionEnum(['subscribe', 'unsubscribe', 'cview'], {
        description: 'Defines the context of the ping.',
        default: undefined,
      }),
    ),
    conversionUrl: t.Optional(
      t.String({
        description:
          "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
      }),
    ),
  },
  {
    description:
      'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
  },
)

export const ChannelConversionPingsSchema = t.Object(
  {
    pings: t.Optional(
      t.Array(ChannelConversionPingSchema, {
        description:
          'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
      }),
    ),
  },
  {
    description:
      'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
  },
)

export const ChannelLocalizationSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: "The localized strings for channel's description." }),
    ),
    title: t.Optional(t.String({ description: "The localized strings for channel's title." })),
  },
  { description: 'Channel localization setting' },
)

export const ChannelSnippetSchema = t.Object(
  {
    country: t.Optional(t.String({ description: 'The country of the channel.' })),
    customUrl: t.Optional(t.String({ description: 'The custom url of the channel.' })),
    defaultLanguage: t.Optional(
      t.String({ description: "The language of the channel's default title and description." }),
    ),
    description: t.Optional(t.String({ description: 'The description of the channel.' })),
    localized: t.Optional(ChannelLocalizationSchema),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time that the channel was created.' }),
    ),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(t.String({ description: "The channel's title." })),
  },
  { description: 'Basic details about a channel, including title, description and thumbnails.' },
)

export const ChannelStatisticsSchema = t.Object(
  {
    commentCount: t.Optional(t.String({ description: 'The number of comments for the channel.' })),
    hiddenSubscriberCount: t.Optional(
      t.Boolean({
        description: 'Whether or not the number of subscribers is shown for this user.',
      }),
    ),
    subscriberCount: t.Optional(
      t.String({ description: 'The number of subscribers that the channel has.' }),
    ),
    videoCount: t.Optional(
      t.String({ description: 'The number of videos uploaded to the channel.' }),
    ),
    viewCount: t.Optional(
      t.String({ description: 'The number of times the channel has been viewed.' }),
    ),
  },
  {
    description:
      'Statistics about a channel: number of subscribers, number of videos in the channel, etc.',
  },
)

export const ChannelStatusSchema = t.Object(
  {
    isLinked: t.Optional(
      t.Boolean({
        description:
          "If true, then the user is linked to either a YouTube username or G+ account. Otherwise, the user doesn't have a public YouTube identity.",
      }),
    ),
    longUploadsStatus: t.Optional(
      t.UnionEnum(['longUploadsUnspecified', 'allowed', 'eligible', 'disallowed'], {
        description:
          'The long uploads status of this channel. See https://support.google.com/youtube/answer/71673 for more information.',
        default: undefined,
      }),
    ),
    madeForKids: t.Optional(t.Boolean()),
    privacyStatus: t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private'], {
        description: 'Privacy status of the channel.',
        default: undefined,
      }),
    ),
    selfDeclaredMadeForKids: t.Optional(t.Boolean()),
  },
  { description: 'JSON template for the status part of a channel.' },
)

export const ChannelTopicDetailsSchema = t.Object(
  {
    topicCategories: t.Optional(
      t.Array(t.String(), {
        description: "A list of Wikipedia URLs that describe the channel's content.",
      }),
    ),
    topicIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of Freebase topic IDs associated with the channel. You can retrieve information about each topic using the Freebase Topic API.',
        deprecated: true,
      }),
    ),
  },
  { description: 'Freebase topic information related to the channel.' },
)

export const ChannelSchema = t.Object(
  {
    auditDetails: t.Optional(ChannelAuditDetailsSchema),
    brandingSettings: t.Optional(ChannelBrandingSettingsSchema),
    contentDetails: t.Optional(ChannelContentDetailsSchema),
    contentOwnerDetails: t.Optional(ChannelContentOwnerDetailsSchema),
    conversionPings: t.Optional(ChannelConversionPingsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the channel.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
        default: 'youtube#channel',
      }),
    ),
    localizations: t.Optional(
      t.Record(t.String(), ChannelLocalizationSchema, {
        description: 'Localizations for different languages',
      }),
    ),
    snippet: t.Optional(ChannelSnippetSchema),
    statistics: t.Optional(ChannelStatisticsSchema),
    status: t.Optional(ChannelStatusSchema),
    topicDetails: t.Optional(ChannelTopicDetailsSchema),
  },
  { description: 'A *channel* resource contains information about a YouTube channel.' },
)

export const ChannelBannerResourceSchema = t.Object(
  {
    etag: t.Optional(t.String()),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelBannerResource".',
        default: 'youtube#channelBannerResource',
      }),
    ),
    url: t.Optional(t.String({ description: 'The URL of this banner image.' })),
  },
  { description: 'A channel banner returned as the response to a channel_banner.insert call.' },
)

export const ChannelListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(t.Array(ChannelSchema)),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channelListResponse".',
      default: 'youtube#channelListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const ChannelProfileDetailsSchema = t.Object({
  channelId: t.Optional(t.String({ description: 'The YouTube channel ID.' })),
  channelUrl: t.Optional(t.String({ description: "The channel's URL." })),
  displayName: t.Optional(t.String({ description: "The channel's display name." })),
  profileImageUrl: t.Optional(t.String({ description: "The channels's avatar URL." })),
})

export const ChannelSectionContentDetailsSchema = t.Object(
  {
    channels: t.Optional(
      t.Array(t.String(), { description: 'The channel ids for type multiple_channels.' }),
    ),
    playlists: t.Optional(
      t.Array(t.String(), {
        description:
          'The playlist ids for type single_playlist and multiple_playlists. For singlePlaylist, only one playlistId is allowed.',
      }),
    ),
  },
  { description: 'Details about a channelsection, including playlists and channels.' },
)

export const ChannelSectionLocalizationSchema = t.Object(
  {
    title: t.Optional(
      t.String({
        description: "The localized strings for channel section's title.",
        deprecated: true,
      }),
    ),
  },
  { description: 'ChannelSection localization setting' },
)

export const ChannelSectionSnippetSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that published the channel section.',
      }),
    ),
    defaultLanguage: t.Optional(
      t.String({
        description: "The language of the channel section's default title and description.",
        deprecated: true,
      }),
    ),
    localized: t.Optional(ChannelSectionLocalizationSchema),
    position: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The position of the channel section in the channel.',
      }),
    ),
    style: t.Optional(
      t.UnionEnum(['channelsectionStyleUnspecified', 'horizontalRow', 'verticalList'], {
        description: 'The style of the channel section.',
        deprecated: true,
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        description: "The channel section's title for multiple_playlists and multiple_channels.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'channelsectionTypeUndefined',
          'singlePlaylist',
          'multiplePlaylists',
          'popularUploads',
          'recentUploads',
          'likes',
          'allPlaylists',
          'likedPlaylists',
          'recentPosts',
          'recentActivity',
          'liveEvents',
          'upcomingEvents',
          'completedEvents',
          'multipleChannels',
          'postedVideos',
          'postedPlaylists',
          'subscriptions',
        ],
        { description: 'The type of the channel section.', default: undefined },
      ),
    ),
  },
  { description: 'Basic details about a channel section, including title, style and position.' },
)

export const ChannelSectionTargetingSchema = t.Object(
  {
    countries: t.Optional(
      t.Array(t.String(), {
        description: 'The country the channel section is targeting.',
        deprecated: true,
      }),
    ),
    languages: t.Optional(
      t.Array(t.String(), {
        description: 'The language the channel section is targeting.',
        deprecated: true,
      }),
    ),
    regions: t.Optional(
      t.Array(t.String(), {
        description: 'The region the channel section is targeting.',
        deprecated: true,
      }),
    ),
  },
  { description: 'ChannelSection targeting setting.' },
)

export const ChannelSectionSchema = t.Object({
  contentDetails: t.Optional(ChannelSectionContentDetailsSchema),
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  id: t.Optional(
    t.String({ description: 'The ID that YouTube uses to uniquely identify the channel section.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
      default: 'youtube#channelSection',
    }),
  ),
  localizations: t.Optional(
    t.Record(t.String(), ChannelSectionLocalizationSchema, {
      description: 'Localizations for different languages',
      deprecated: true,
    }),
  ),
  snippet: t.Optional(ChannelSectionSnippetSchema),
  targeting: t.Optional(ChannelSectionTargetingSchema),
})

export const ChannelSectionListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(ChannelSectionSchema, {
      description: 'A list of ChannelSections that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSectionListResponse".',
      default: 'youtube#channelSectionListResponse',
    }),
  ),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const ChannelToStoreLinkDetailsBillingDetailsSchema = t.Object(
  {
    billingStatus: t.Optional(
      t.UnionEnum(
        [
          'billingStatusUnspecified',
          'billingStatusPending',
          'billingStatusActive',
          'billingStatusInactive',
        ],
        { description: 'The current billing profile status.', default: undefined },
      ),
    ),
  },
  { description: 'Information specific to billing.' },
)

export const ChannelToStoreLinkDetailsSchema = t.Object(
  {
    billingDetails: t.Optional(ChannelToStoreLinkDetailsBillingDetailsSchema),
    merchantId: t.Optional(t.String({ description: 'Google Merchant Center id of the store.' })),
    storeName: t.Optional(t.String({ description: 'Name of the store.' })),
    storeUrl: t.Optional(t.String({ description: 'Landing page of the store.' })),
  },
  {
    description:
      'Information specific to a store on a merchandising platform linked to a YouTube channel.',
  },
)

export const CommentSnippetAuthorChannelIdSchema = t.Object(
  { value: t.Optional(t.String()) },
  { description: "The id of the author's YouTube channel, if any." },
)

export const CommentSnippetSchema = t.Object(
  {
    authorChannelId: t.Optional(CommentSnippetAuthorChannelIdSchema),
    authorChannelUrl: t.Optional(
      t.String({ description: "Link to the author's YouTube channel, if any." }),
    ),
    authorDisplayName: t.Optional(
      t.String({ description: 'The name of the user who posted the comment.' }),
    ),
    authorProfileImageUrl: t.Optional(
      t.String({ description: 'The URL for the avatar of the user who posted the comment.' }),
    ),
    canRate: t.Optional(
      t.Boolean({ description: 'Whether the current viewer can rate this comment.' }),
    ),
    channelId: t.Optional(
      t.String({
        description:
          "The id of the corresponding YouTube channel. In case of a channel comment this is the channel the comment refers to. In case of a video comment it's the video's channel.",
      }),
    ),
    likeCount: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The total number of likes this comment has received.',
      }),
    ),
    moderationStatus: t.Optional(
      t.UnionEnum(['published', 'heldForReview', 'likelySpam', 'rejected'], {
        description:
          "The comment's moderation status. Will not be set if the comments were requested through the id filter.",
        default: undefined,
      }),
    ),
    parentId: t.Optional(
      t.String({ description: 'The unique id of the parent comment, only set for replies.' }),
    ),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time when the comment was originally published.' }),
    ),
    textDisplay: t.Optional(
      t.String({
        description:
          "The comment's text. The format is either plain text or HTML dependent on what has been requested. Even the plain text representation may differ from the text originally posted in that it may replace video links with video titles etc.",
      }),
    ),
    textOriginal: t.Optional(
      t.String({
        description:
          "The comment's original raw text as initially posted or last updated. The original text will only be returned if it is accessible to the viewer, which is only guaranteed if the viewer is the comment's author.",
      }),
    ),
    updatedAt: t.Optional(
      t.Date({ description: 'The date and time when the comment was last updated.' }),
    ),
    videoId: t.Optional(
      t.String({ description: 'The ID of the video the comment refers to, if any.' }),
    ),
    viewerRating: t.Optional(
      t.UnionEnum(['none', 'like', 'dislike'], {
        description:
          'The rating the viewer has given to this comment. For the time being this will never return RATE_TYPE_DISLIKE and instead return RATE_TYPE_NONE. This may change in the future.',
        default: undefined,
      }),
    ),
  },
  { description: 'Basic details about a comment, such as its author and text.' },
)

export const CommentSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the comment.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
        default: 'youtube#comment',
      }),
    ),
    snippet: t.Optional(CommentSnippetSchema),
  },
  { description: 'A *comment* represents a single YouTube comment.' },
)

export const CommentListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(CommentSchema, { description: 'A list of comments that match the request criteria.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#commentListResponse".',
      default: 'youtube#commentListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const CommentThreadRepliesSchema = t.Object(
  {
    comments: t.Optional(
      t.Array(CommentSchema, {
        description:
          'A limited number of replies. Unless the number of replies returned equals total_reply_count in the snippet the returned replies are only a subset of the total number of replies.',
      }),
    ),
  },
  { description: 'Comments written in (direct or indirect) reply to the top level comment.' },
)

export const CommentThreadSnippetSchema = t.Object(
  {
    canReply: t.Optional(
      t.Boolean({
        description:
          'Whether the current viewer of the thread can reply to it. This is viewer specific - other viewers may see a different value for this field.',
      }),
    ),
    channelId: t.Optional(
      t.String({
        description:
          "The YouTube channel the comments in the thread refer to or the channel with the video the comments refer to. If video_id isn't set the comments refer to the channel itself.",
      }),
    ),
    isPublic: t.Optional(
      t.Boolean({
        description:
          'Whether the thread (and therefore all its comments) is visible to all YouTube users.',
      }),
    ),
    topLevelComment: t.Optional(CommentSchema),
    totalReplyCount: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The total number of replies (not including the top level comment).',
      }),
    ),
    videoId: t.Optional(
      t.String({
        description:
          'The ID of the video the comments refer to, if any. No video_id implies a channel discussion comment.',
      }),
    ),
  },
  { description: 'Basic details about a comment thread.' },
)

export const CommentThreadSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({
        description: 'The ID that YouTube uses to uniquely identify the comment thread.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
        default: 'youtube#commentThread',
      }),
    ),
    replies: t.Optional(CommentThreadRepliesSchema),
    snippet: t.Optional(CommentThreadSnippetSchema),
  },
  {
    description:
      'A *comment thread* represents information that applies to a top level comment and all its replies. It can also include the top level comment itself and some of the replies.',
  },
)

export const CommentThreadListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(CommentThreadSchema, {
      description: 'A list of comment threads that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThreadListResponse".',
      default: 'youtube#commentThreadListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const ContentRatingSchema = t.Object(
  {
    acbRating: t.Optional(
      t.UnionEnum(
        [
          'acbUnspecified',
          'acbE',
          'acbP',
          'acbC',
          'acbG',
          'acbPg',
          'acbM',
          'acbMa15plus',
          'acbR18plus',
          'acbUnrated',
        ],
        {
          description:
            "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
          default: undefined,
        },
      ),
    ),
    agcomRating: t.Optional(
      t.UnionEnum(['agcomUnspecified', 'agcomT', 'agcomVm14', 'agcomVm18', 'agcomUnrated'], {
        description:
          "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
        default: undefined,
      }),
    ),
    anatelRating: t.Optional(
      t.UnionEnum(
        [
          'anatelUnspecified',
          'anatelF',
          'anatelI',
          'anatelI7',
          'anatelI10',
          'anatelI12',
          'anatelR',
          'anatelA',
          'anatelUnrated',
        ],
        {
          description:
            "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
          default: undefined,
        },
      ),
    ),
    bbfcRating: t.Optional(
      t.UnionEnum(
        [
          'bbfcUnspecified',
          'bbfcU',
          'bbfcPg',
          'bbfc12a',
          'bbfc12',
          'bbfc15',
          'bbfc18',
          'bbfcR18',
          'bbfcUnrated',
        ],
        {
          description: "The video's British Board of Film Classification (BBFC) rating.",
          default: undefined,
        },
      ),
    ),
    bfvcRating: t.Optional(
      t.UnionEnum(
        [
          'bfvcUnspecified',
          'bfvcG',
          'bfvcE',
          'bfvc13',
          'bfvc15',
          'bfvc18',
          'bfvc20',
          'bfvcB',
          'bfvcUnrated',
        ],
        {
          description: "The video's rating from Thailand's Board of Film and Video Censors.",
          default: undefined,
        },
      ),
    ),
    bmukkRating: t.Optional(
      t.UnionEnum(
        [
          'bmukkUnspecified',
          'bmukkAa',
          'bmukk6',
          'bmukk8',
          'bmukk10',
          'bmukk12',
          'bmukk14',
          'bmukk16',
          'bmukkUnrated',
        ],
        {
          description:
            "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
          default: undefined,
        },
      ),
    ),
    catvRating: t.Optional(
      t.UnionEnum(
        [
          'catvUnspecified',
          'catvC',
          'catvC8',
          'catvG',
          'catvPg',
          'catv14plus',
          'catv18plus',
          'catvUnrated',
          'catvE',
        ],
        {
          description:
            "Rating system for Canadian TV - Canadian TV Classification System The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
          default: undefined,
        },
      ),
    ),
    catvfrRating: t.Optional(
      t.UnionEnum(
        [
          'catvfrUnspecified',
          'catvfrG',
          'catvfr8plus',
          'catvfr13plus',
          'catvfr16plus',
          'catvfr18plus',
          'catvfrUnrated',
          'catvfrE',
        ],
        {
          description:
            "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
          default: undefined,
        },
      ),
    ),
    cbfcRating: t.Optional(
      t.UnionEnum(
        [
          'cbfcUnspecified',
          'cbfcU',
          'cbfcUA',
          'cbfcUA7plus',
          'cbfcUA13plus',
          'cbfcUA16plus',
          'cbfcA',
          'cbfcS',
          'cbfcUnrated',
        ],
        {
          description: "The video's Central Board of Film Certification (CBFC - India) rating.",
          default: undefined,
        },
      ),
    ),
    cccRating: t.Optional(
      t.UnionEnum(
        ['cccUnspecified', 'cccTe', 'ccc6', 'ccc14', 'ccc18', 'ccc18v', 'ccc18s', 'cccUnrated'],
        {
          description: "The video's Consejo de Calificación Cinematográfica (Chile) rating.",
          default: undefined,
        },
      ),
    ),
    cceRating: t.Optional(
      t.UnionEnum(
        ['cceUnspecified', 'cceM4', 'cceM6', 'cceM12', 'cceM16', 'cceM18', 'cceUnrated', 'cceM14'],
        {
          description:
            "The video's rating from Portugal's Comissão de Classificação de Espect´culos.",
          default: undefined,
        },
      ),
    ),
    chfilmRating: t.Optional(
      t.UnionEnum(
        [
          'chfilmUnspecified',
          'chfilm0',
          'chfilm6',
          'chfilm12',
          'chfilm16',
          'chfilm18',
          'chfilmUnrated',
        ],
        { description: "The video's rating in Switzerland.", default: undefined },
      ),
    ),
    chvrsRating: t.Optional(
      t.UnionEnum(
        [
          'chvrsUnspecified',
          'chvrsG',
          'chvrsPg',
          'chvrs14a',
          'chvrs18a',
          'chvrsR',
          'chvrsE',
          'chvrsUnrated',
        ],
        {
          description: "The video's Canadian Home Video Rating System (CHVRS) rating.",
          default: undefined,
        },
      ),
    ),
    cicfRating: t.Optional(
      t.UnionEnum(['cicfUnspecified', 'cicfE', 'cicfKtEa', 'cicfKntEna', 'cicfUnrated'], {
        description: "The video's rating from the Commission de Contrôle des Films (Belgium).",
        default: undefined,
      }),
    ),
    cnaRating: t.Optional(
      t.UnionEnum(
        ['cnaUnspecified', 'cnaAp', 'cna12', 'cna15', 'cna18', 'cna18plus', 'cnaUnrated'],
        {
          description:
            "The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).",
          default: undefined,
        },
      ),
    ),
    cncRating: t.Optional(
      t.UnionEnum(
        [
          'cncUnspecified',
          'cncT',
          'cnc10',
          'cnc12',
          'cnc16',
          'cnc18',
          'cncE',
          'cncInterdiction',
          'cncUnrated',
        ],
        {
          description: 'Rating system in France - Commission de classification cinematographique',
          default: undefined,
        },
      ),
    ),
    csaRating: t.Optional(
      t.UnionEnum(
        [
          'csaUnspecified',
          'csaT',
          'csa10',
          'csa12',
          'csa16',
          'csa18',
          'csaInterdiction',
          'csaUnrated',
        ],
        {
          description:
            "The video's rating from France's Conseil supérieur de l’audiovisuel, which rates broadcast content.",
          default: undefined,
        },
      ),
    ),
    cscfRating: t.Optional(
      t.UnionEnum(
        [
          'cscfUnspecified',
          'cscfAl',
          'cscfA',
          'cscf6',
          'cscf9',
          'cscf12',
          'cscf16',
          'cscf18',
          'cscfUnrated',
        ],
        {
          description:
            "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
          default: undefined,
        },
      ),
    ),
    czfilmRating: t.Optional(
      t.UnionEnum(
        ['czfilmUnspecified', 'czfilmU', 'czfilm12', 'czfilm14', 'czfilm18', 'czfilmUnrated'],
        { description: "The video's rating in the Czech Republic.", default: undefined },
      ),
    ),
    djctqRating: t.Optional(
      t.UnionEnum(
        [
          'djctqUnspecified',
          'djctqL',
          'djctq10',
          'djctq12',
          'djctq14',
          'djctq16',
          'djctq18',
          'djctqEr',
          'djctqL10',
          'djctqL12',
          'djctqL14',
          'djctqL16',
          'djctqL18',
          'djctq1012',
          'djctq1014',
          'djctq1016',
          'djctq1018',
          'djctq1214',
          'djctq1216',
          'djctq1218',
          'djctq1416',
          'djctq1418',
          'djctq1618',
          'djctqUnrated',
        ],
        {
          description:
            "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCQT - Brazil) rating.",
          default: undefined,
        },
      ),
    ),
    djctqRatingReasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'djctqRatingReasonUnspecified',
            'djctqViolence',
            'djctqExtremeViolence',
            'djctqSexualContent',
            'djctqNudity',
            'djctqSex',
            'djctqExplicitSex',
            'djctqDrugs',
            'djctqLegalDrugs',
            'djctqIllegalDrugs',
            'djctqInappropriateLanguage',
            'djctqCriminalActs',
            'djctqImpactingContent',
          ],
          { default: undefined },
        ),
        { description: 'Reasons that explain why the video received its DJCQT (Brazil) rating.' },
      ),
    ),
    ecbmctRating: t.Optional(
      t.UnionEnum(
        [
          'ecbmctUnspecified',
          'ecbmctG',
          'ecbmct7a',
          'ecbmct7plus',
          'ecbmct13a',
          'ecbmct13plus',
          'ecbmct15a',
          'ecbmct15plus',
          'ecbmct18plus',
          'ecbmctUnrated',
        ],
        {
          description:
            'Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism',
          default: undefined,
        },
      ),
    ),
    eefilmRating: t.Optional(
      t.UnionEnum(
        [
          'eefilmUnspecified',
          'eefilmPere',
          'eefilmL',
          'eefilmMs6',
          'eefilmK6',
          'eefilmMs12',
          'eefilmK12',
          'eefilmK14',
          'eefilmK16',
          'eefilmUnrated',
        ],
        { description: "The video's rating in Estonia.", default: undefined },
      ),
    ),
    egfilmRating: t.Optional(
      t.UnionEnum(['egfilmUnspecified', 'egfilmGn', 'egfilm18', 'egfilmBn', 'egfilmUnrated'], {
        description: "The video's rating in Egypt.",
        default: undefined,
      }),
    ),
    eirinRating: t.Optional(
      t.UnionEnum(
        ['eirinUnspecified', 'eirinG', 'eirinPg12', 'eirinR15plus', 'eirinR18plus', 'eirinUnrated'],
        {
          description: "The video's Eirin (映倫) rating. Eirin is the Japanese rating system.",
          default: undefined,
        },
      ),
    ),
    fcbmRating: t.Optional(
      t.UnionEnum(
        [
          'fcbmUnspecified',
          'fcbmU',
          'fcbmPg13',
          'fcbmP13',
          'fcbm18',
          'fcbm18sx',
          'fcbm18pa',
          'fcbm18sg',
          'fcbm18pl',
          'fcbmUnrated',
        ],
        {
          description: "The video's rating from Malaysia's Film Censorship Board.",
          default: undefined,
        },
      ),
    ),
    fcoRating: t.Optional(
      t.UnionEnum(['fcoUnspecified', 'fcoI', 'fcoIia', 'fcoIib', 'fcoIi', 'fcoIii', 'fcoUnrated'], {
        description:
          "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
        default: undefined,
      }),
    ),
    fmocRating: t.Optional(
      t.UnionEnum(
        [
          'fmocUnspecified',
          'fmocU',
          'fmoc10',
          'fmoc12',
          'fmoc16',
          'fmoc18',
          'fmocE',
          'fmocUnrated',
        ],
        {
          description:
            'This property has been deprecated. Use the contentDetails.contentRating.cncRating instead.',
          deprecated: true,
          default: undefined,
        },
      ),
    ),
    fpbRating: t.Optional(
      t.UnionEnum(
        [
          'fpbUnspecified',
          'fpbA',
          'fpbPg',
          'fpb79Pg',
          'fpb1012Pg',
          'fpb13',
          'fpb16',
          'fpb18',
          'fpbX18',
          'fpbXx',
          'fpbUnrated',
          'fpb10',
        ],
        {
          description: "The video's rating from South Africa's Film and Publication Board.",
          default: undefined,
        },
      ),
    ),
    fpbRatingReasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'fpbRatingReasonUnspecified',
            'fpbBlasphemy',
            'fpbLanguage',
            'fpbNudity',
            'fpbPrejudice',
            'fpbSex',
            'fpbViolence',
            'fpbDrugs',
            'fpbSexualViolence',
            'fpbHorror',
            'fpbCriminalTechniques',
            'fpbImitativeActsTechniques',
          ],
          { default: undefined },
        ),
        {
          description: 'Reasons that explain why the video received its FPB (South Africa) rating.',
        },
      ),
    ),
    fskRating: t.Optional(
      t.UnionEnum(['fskUnspecified', 'fsk0', 'fsk6', 'fsk12', 'fsk16', 'fsk18', 'fskUnrated'], {
        description:
          "The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.",
        default: undefined,
      }),
    ),
    grfilmRating: t.Optional(
      t.UnionEnum(
        [
          'grfilmUnspecified',
          'grfilmK',
          'grfilmE',
          'grfilmK12',
          'grfilmK13',
          'grfilmK15',
          'grfilmK17',
          'grfilmK18',
          'grfilmUnrated',
        ],
        { description: "The video's rating in Greece.", default: undefined },
      ),
    ),
    icaaRating: t.Optional(
      t.UnionEnum(
        [
          'icaaUnspecified',
          'icaaApta',
          'icaa7',
          'icaa12',
          'icaa13',
          'icaa16',
          'icaa18',
          'icaaX',
          'icaaUnrated',
        ],
        {
          description:
            "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
          default: undefined,
        },
      ),
    ),
    ifcoRating: t.Optional(
      t.UnionEnum(
        [
          'ifcoUnspecified',
          'ifcoG',
          'ifcoPg',
          'ifco12',
          'ifco12a',
          'ifco15',
          'ifco15a',
          'ifco16',
          'ifco18',
          'ifcoUnrated',
        ],
        {
          description:
            "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the IFCO website for more information.",
          default: undefined,
        },
      ),
    ),
    ilfilmRating: t.Optional(
      t.UnionEnum(
        [
          'ilfilmUnspecified',
          'ilfilmAa',
          'ilfilm12',
          'ilfilm14',
          'ilfilm16',
          'ilfilm18',
          'ilfilmUnrated',
        ],
        { description: "The video's rating in Israel.", default: undefined },
      ),
    ),
    incaaRating: t.Optional(
      t.UnionEnum(
        [
          'incaaUnspecified',
          'incaaAtp',
          'incaaSam13',
          'incaaSam16',
          'incaaSam18',
          'incaaC',
          'incaaUnrated',
        ],
        {
          description:
            "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
          default: undefined,
        },
      ),
    ),
    kfcbRating: t.Optional(
      t.UnionEnum(['kfcbUnspecified', 'kfcbG', 'kfcbPg', 'kfcb16plus', 'kfcbR', 'kfcbUnrated'], {
        description: "The video's rating from the Kenya Film Classification Board.",
        default: undefined,
      }),
    ),
    kijkwijzerRating: t.Optional(
      t.UnionEnum(
        [
          'kijkwijzerUnspecified',
          'kijkwijzerAl',
          'kijkwijzer6',
          'kijkwijzer9',
          'kijkwijzer12',
          'kijkwijzer16',
          'kijkwijzer18',
          'kijkwijzerUnrated',
        ],
        {
          description:
            "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
          default: undefined,
        },
      ),
    ),
    kmrbRating: t.Optional(
      t.UnionEnum(
        [
          'kmrbUnspecified',
          'kmrbAll',
          'kmrb12plus',
          'kmrb15plus',
          'kmrbTeenr',
          'kmrbR',
          'kmrbUnrated',
        ],
        {
          description:
            "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
          default: undefined,
        },
      ),
    ),
    lsfRating: t.Optional(
      t.UnionEnum(
        [
          'lsfUnspecified',
          'lsfSu',
          'lsfA',
          'lsfBo',
          'lsf13',
          'lsfR',
          'lsf17',
          'lsfD',
          'lsf21',
          'lsfUnrated',
        ],
        {
          description: "The video's rating from Indonesia's Lembaga Sensor Film.",
          default: undefined,
        },
      ),
    ),
    mccaaRating: t.Optional(
      t.UnionEnum(
        [
          'mccaaUnspecified',
          'mccaaU',
          'mccaaPg',
          'mccaa12a',
          'mccaa12',
          'mccaa14',
          'mccaa15',
          'mccaa16',
          'mccaa18',
          'mccaaUnrated',
        ],
        {
          description: "The video's rating from Malta's Film Age-Classification Board.",
          default: undefined,
        },
      ),
    ),
    mccypRating: t.Optional(
      t.UnionEnum(['mccypUnspecified', 'mccypA', 'mccyp7', 'mccyp11', 'mccyp15', 'mccypUnrated'], {
        description:
          "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
        default: undefined,
      }),
    ),
    mcstRating: t.Optional(
      t.UnionEnum(
        [
          'mcstUnspecified',
          'mcstP',
          'mcst0',
          'mcstC13',
          'mcstC16',
          'mcst16plus',
          'mcstC18',
          'mcstGPg',
          'mcstUnrated',
        ],
        { description: "The video's rating system for Vietnam - MCST", default: undefined },
      ),
    ),
    mdaRating: t.Optional(
      t.UnionEnum(
        ['mdaUnspecified', 'mdaG', 'mdaPg', 'mdaPg13', 'mdaNc16', 'mdaM18', 'mdaR21', 'mdaUnrated'],
        {
          description:
            "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, it's Board of Film Censors (BFC).",
          default: undefined,
        },
      ),
    ),
    medietilsynetRating: t.Optional(
      t.UnionEnum(
        [
          'medietilsynetUnspecified',
          'medietilsynetA',
          'medietilsynet6',
          'medietilsynet7',
          'medietilsynet9',
          'medietilsynet11',
          'medietilsynet12',
          'medietilsynet15',
          'medietilsynet18',
          'medietilsynetUnrated',
        ],
        {
          description: "The video's rating from Medietilsynet, the Norwegian Media Authority.",
          default: undefined,
        },
      ),
    ),
    mekuRating: t.Optional(
      t.UnionEnum(
        ['mekuUnspecified', 'mekuS', 'meku7', 'meku12', 'meku16', 'meku18', 'mekuUnrated'],
        {
          description:
            "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
          default: undefined,
        },
      ),
    ),
    menaMpaaRating: t.Optional(
      t.UnionEnum(
        [
          'menaMpaaUnspecified',
          'menaMpaaG',
          'menaMpaaPg',
          'menaMpaaPg13',
          'menaMpaaR',
          'menaMpaaUnrated',
        ],
        {
          description:
            'The rating system for MENA countries, a clone of MPAA. It is needed to prevent titles go live w/o additional QC check, since some of them can be inappropriate for the countries at all. See b/33408548 for more details.',
          default: undefined,
        },
      ),
    ),
    mibacRating: t.Optional(
      t.UnionEnum(
        [
          'mibacUnspecified',
          'mibacT',
          'mibacVap',
          'mibacVm6',
          'mibacVm12',
          'mibacVm14',
          'mibacVm16',
          'mibacVm18',
          'mibacUnrated',
        ],
        {
          description:
            "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
          default: undefined,
        },
      ),
    ),
    mocRating: t.Optional(
      t.UnionEnum(
        [
          'mocUnspecified',
          'mocE',
          'mocT',
          'moc7',
          'moc12',
          'moc15',
          'moc18',
          'mocX',
          'mocBanned',
          'mocUnrated',
        ],
        { description: "The video's Ministerio de Cultura (Colombia) rating.", default: undefined },
      ),
    ),
    moctwRating: t.Optional(
      t.UnionEnum(
        [
          'moctwUnspecified',
          'moctwG',
          'moctwP',
          'moctwPg',
          'moctwR',
          'moctwUnrated',
          'moctwR12',
          'moctwR15',
        ],
        {
          description: "The video's rating from Taiwan's Ministry of Culture (文化部).",
          default: undefined,
        },
      ),
    ),
    mpaaRating: t.Optional(
      t.UnionEnum(
        [
          'mpaaUnspecified',
          'mpaaG',
          'mpaaPg',
          'mpaaPg13',
          'mpaaR',
          'mpaaNc17',
          'mpaaX',
          'mpaaUnrated',
        ],
        {
          description: "The video's Motion Picture Association of America (MPAA) rating.",
          default: undefined,
        },
      ),
    ),
    mpaatRating: t.Optional(
      t.UnionEnum(['mpaatUnspecified', 'mpaatGb', 'mpaatRb'], {
        description:
          'The rating system for trailer, DVD, and Ad in the US. See http://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html.',
        default: undefined,
      }),
    ),
    mtrcbRating: t.Optional(
      t.UnionEnum(
        [
          'mtrcbUnspecified',
          'mtrcbG',
          'mtrcbPg',
          'mtrcbR13',
          'mtrcbR16',
          'mtrcbR18',
          'mtrcbX',
          'mtrcbUnrated',
        ],
        {
          description:
            "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
          default: undefined,
        },
      ),
    ),
    nbcRating: t.Optional(
      t.UnionEnum(
        [
          'nbcUnspecified',
          'nbcG',
          'nbcPg',
          'nbc12plus',
          'nbc15plus',
          'nbc18plus',
          'nbc18plusr',
          'nbcPu',
          'nbcUnrated',
        ],
        {
          description: "The video's rating from the Maldives National Bureau of Classification.",
          default: undefined,
        },
      ),
    ),
    nbcplRating: t.Optional(
      t.UnionEnum(
        [
          'nbcplUnspecified',
          'nbcplI',
          'nbcplIi',
          'nbcplIii',
          'nbcplIv',
          'nbcpl18plus',
          'nbcplUnrated',
        ],
        { description: "The video's rating in Poland.", default: undefined },
      ),
    ),
    nfrcRating: t.Optional(
      t.UnionEnum(['nfrcUnspecified', 'nfrcA', 'nfrcB', 'nfrcC', 'nfrcD', 'nfrcX', 'nfrcUnrated'], {
        description: "The video's rating from the Bulgarian National Film Center.",
        default: undefined,
      }),
    ),
    nfvcbRating: t.Optional(
      t.UnionEnum(
        [
          'nfvcbUnspecified',
          'nfvcbG',
          'nfvcbPg',
          'nfvcb12',
          'nfvcb12a',
          'nfvcb15',
          'nfvcb18',
          'nfvcbRe',
          'nfvcbUnrated',
        ],
        {
          description: "The video's rating from Nigeria's National Film and Video Censors Board.",
          default: undefined,
        },
      ),
    ),
    nkclvRating: t.Optional(
      t.UnionEnum(
        [
          'nkclvUnspecified',
          'nkclvU',
          'nkclv7plus',
          'nkclv12plus',
          'nkclv16plus',
          'nkclv18plus',
          'nkclvUnrated',
        ],
        {
          description:
            "The video's rating from the Nacionãlais Kino centrs (National Film Centre of Latvia).",
          default: undefined,
        },
      ),
    ),
    nmcRating: t.Optional(
      t.UnionEnum(
        [
          'nmcUnspecified',
          'nmcG',
          'nmcPg',
          'nmcPg13',
          'nmcPg15',
          'nmc15plus',
          'nmc18plus',
          'nmc18tc',
          'nmcUnrated',
        ],
        {
          description: 'The National Media Council ratings system for United Arab Emirates.',
          default: undefined,
        },
      ),
    ),
    oflcRating: t.Optional(
      t.UnionEnum(
        [
          'oflcUnspecified',
          'oflcG',
          'oflcPg',
          'oflcM',
          'oflcR13',
          'oflcR15',
          'oflcR16',
          'oflcR18',
          'oflcUnrated',
          'oflcRp13',
          'oflcRp16',
          'oflcRp18',
        ],
        {
          description:
            "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
          default: undefined,
        },
      ),
    ),
    pefilmRating: t.Optional(
      t.UnionEnum(
        ['pefilmUnspecified', 'pefilmPt', 'pefilmPg', 'pefilm14', 'pefilm18', 'pefilmUnrated'],
        { description: "The video's rating in Peru.", default: undefined },
      ),
    ),
    rcnofRating: t.Optional(
      t.UnionEnum(
        [
          'rcnofUnspecified',
          'rcnofI',
          'rcnofIi',
          'rcnofIii',
          'rcnofIv',
          'rcnofV',
          'rcnofVi',
          'rcnofUnrated',
        ],
        {
          description:
            "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
          default: undefined,
        },
      ),
    ),
    resorteviolenciaRating: t.Optional(
      t.UnionEnum(
        [
          'resorteviolenciaUnspecified',
          'resorteviolenciaA',
          'resorteviolenciaB',
          'resorteviolenciaC',
          'resorteviolenciaD',
          'resorteviolenciaE',
          'resorteviolenciaUnrated',
        ],
        { description: "The video's rating in Venezuela.", default: undefined },
      ),
    ),
    rtcRating: t.Optional(
      t.UnionEnum(
        ['rtcUnspecified', 'rtcAa', 'rtcA', 'rtcB', 'rtcB15', 'rtcC', 'rtcD', 'rtcUnrated'],
        {
          description:
            "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
          default: undefined,
        },
      ),
    ),
    rteRating: t.Optional(
      t.UnionEnum(['rteUnspecified', 'rteGa', 'rteCh', 'rtePs', 'rteMa', 'rteUnrated'], {
        description: "The video's rating from Ireland's Raidió Teilifís Éireann.",
        default: undefined,
      }),
    ),
    russiaRating: t.Optional(
      t.UnionEnum(
        [
          'russiaUnspecified',
          'russia0',
          'russia6',
          'russia12',
          'russia16',
          'russia18',
          'russiaUnrated',
        ],
        {
          description:
            "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
          default: undefined,
        },
      ),
    ),
    skfilmRating: t.Optional(
      t.UnionEnum(
        ['skfilmUnspecified', 'skfilmG', 'skfilmP2', 'skfilmP5', 'skfilmP8', 'skfilmUnrated'],
        { description: "The video's rating in Slovakia.", default: undefined },
      ),
    ),
    smaisRating: t.Optional(
      t.UnionEnum(
        [
          'smaisUnspecified',
          'smaisL',
          'smais7',
          'smais12',
          'smais14',
          'smais16',
          'smais18',
          'smaisUnrated',
        ],
        { description: "The video's rating in Iceland.", default: undefined },
      ),
    ),
    smsaRating: t.Optional(
      t.UnionEnum(['smsaUnspecified', 'smsaA', 'smsa7', 'smsa11', 'smsa15', 'smsaUnrated'], {
        description: "The video's rating from Statens medieråd (Sweden's National Media Council).",
        default: undefined,
      }),
    ),
    tvpgRating: t.Optional(
      t.UnionEnum(
        [
          'tvpgUnspecified',
          'tvpgY',
          'tvpgY7',
          'tvpgY7Fv',
          'tvpgG',
          'tvpgPg',
          'pg14',
          'tvpgMa',
          'tvpgUnrated',
        ],
        { description: "The video's TV Parental Guidelines (TVPG) rating.", default: undefined },
      ),
    ),
    ytRating: t.Optional(
      t.UnionEnum(['ytUnspecified', 'ytAgeRestricted'], {
        description: 'A rating that YouTube uses to identify age-restricted content.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Ratings schemes. The country-specific ratings are mostly for movies and shows. LINT.IfChange',
  },
)

export const CuepointSchema = t.Object(
  {
    cueType: t.Optional(t.UnionEnum(['cueTypeUnspecified', 'cueTypeAd'], { default: undefined })),
    durationSecs: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The duration of this cuepoint.',
      }),
    ),
    etag: t.Optional(t.String()),
    id: t.Optional(t.String({ description: 'The identifier for cuepoint resource.' })),
    insertionOffsetTimeMs: t.Optional(
      t.String({
        description:
          'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
      }),
    ),
    walltimeMs: t.Optional(
      t.String({
        description:
          'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
      }),
    ),
  },
  {
    description:
      'Note that there may be a 5-second end-point resolution issue. For instance, if a cuepoint comes in for 22:03:27, we may stuff the cuepoint into 22:03:25 or 22:03:30, depending. This is an artifact of HLS.',
  },
)

export const CuepointScheduleSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'This field is semantically required. If it is set false or not set, other fields in this message will be ignored.',
      }),
    ),
    pauseAdsUntil: t.Optional(
      t.String({
        description:
          'If set, automatic cuepoint insertion is paused until this timestamp ("No Ad Zone"). The value is specified in ISO 8601 format.',
      }),
    ),
    repeatIntervalSecs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Interval frequency in seconds that api uses to insert cuepoints automatically.',
      }),
    ),
    scheduleStrategy: t.Optional(
      t.UnionEnum(['scheduleStrategyUnspecified', 'concurrent', 'nonConcurrent'], {
        description: 'The strategy to use when scheduling cuepoints.',
        default: undefined,
      }),
    ),
  },
  { description: 'Schedule to insert cuepoints into a broadcast by ads automator.' },
)

export const GeoPointSchema = t.Object(
  {
    altitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'Altitude above the reference ellipsoid, in meters.',
      }),
    ),
    latitude: t.Optional(t.Number({ format: 'double', description: 'Latitude in degrees.' })),
    longitude: t.Optional(t.Number({ format: 'double', description: 'Longitude in degrees.' })),
  },
  { description: 'Geographical coordinates of a point, in WGS84.' },
)

export const I18nLanguageSnippetSchema = t.Object(
  {
    hl: t.Optional(
      t.String({ description: 'A short BCP-47 code that uniquely identifies a language.' }),
    ),
    name: t.Optional(
      t.String({ description: 'The human-readable name of the language in the language itself.' }),
    ),
  },
  {
    description:
      'Basic details about an i18n language, such as language code and human-readable name.',
  },
)

export const I18nLanguageSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the i18n language.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguage".',
        default: 'youtube#i18nLanguage',
      }),
    ),
    snippet: t.Optional(I18nLanguageSnippetSchema),
  },
  {
    description:
      'An *i18nLanguage* resource identifies a UI language currently supported by YouTube.',
  },
)

export const I18nLanguageListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({ description: 'Serialized EventId of the request which produced this response.' }),
  ),
  items: t.Optional(
    t.Array(I18nLanguageSchema, {
      description:
        'A list of supported i18n languages. In this map, the i18n language ID is the map key, and its value is the corresponding i18nLanguage resource.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguageListResponse".',
      default: 'youtube#i18nLanguageListResponse',
    }),
  ),
  visitorId: t.Optional(t.String({ description: 'The visitorId identifies the visitor.' })),
})

export const I18nRegionSnippetSchema = t.Object(
  {
    gl: t.Optional(t.String({ description: 'The region code as a 2-letter ISO country code.' })),
    name: t.Optional(t.String({ description: 'The human-readable name of the region.' })),
  },
  {
    description: 'Basic details about an i18n region, such as region code and human-readable name.',
  },
)

export const I18nRegionSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the i18n region.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegion".',
        default: 'youtube#i18nRegion',
      }),
    ),
    snippet: t.Optional(I18nRegionSnippetSchema),
  },
  { description: 'A *i18nRegion* resource identifies a region where YouTube is available.' },
)

export const I18nRegionListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(I18nRegionSchema, {
      description:
        'A list of regions where YouTube is available. In this map, the i18n region ID is the map key, and its value is the corresponding i18nRegion resource.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegionListResponse".',
      default: 'youtube#i18nRegionListResponse',
    }),
  ),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const InvideoPositionSchema = t.Object(
  {
    cornerPosition: t.Optional(
      t.UnionEnum(['topLeft', 'topRight', 'bottomLeft', 'bottomRight'], {
        description: 'Describes in which corner of the video the visual widget will appear.',
        default: undefined,
      }),
    ),
    type: t.Optional(t.Literal('corner', { description: 'Defines the position type.' })),
  },
  {
    description:
      'Describes the spatial position of a visual widget inside a video. It is a union of various position types, out of which only will be set one.',
  },
)

export const InvideoTimingSchema = t.Object(
  {
    durationMs: t.Optional(
      t.String({
        description:
          'Defines the duration in milliseconds for which the promotion should be displayed. If missing, the client should use the default.',
      }),
    ),
    offsetMs: t.Optional(
      t.String({
        description:
          'Defines the time at which the promotion will appear. Depending on the value of type the value of the offsetMs field will represent a time offset from the start or from the end of the video, expressed in milliseconds.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['offsetFromStart', 'offsetFromEnd'], {
        description:
          'Describes a timing type. If the value is offsetFromStart, then the offsetMs field represents an offset from the start of the video. If the value is offsetFromEnd, then the offsetMs field represents an offset from the end of the video.',
        default: undefined,
      }),
    ),
  },
  { description: 'Describes a temporal position of a visual widget inside a video.' },
)

export const InvideoBrandingSchema = t.Object(
  {
    imageBytes: t.Optional(
      t.String({
        format: 'byte',
        description: 'The bytes the uploaded image. Only used in api to youtube communication.',
      }),
    ),
    imageUrl: t.Optional(
      t.String({
        description: 'The url of the uploaded image. Only used in apiary to api communication.',
      }),
    ),
    position: t.Optional(InvideoPositionSchema),
    targetChannelId: t.Optional(
      t.String({
        description:
          'The channel to which this branding links. If not present it defaults to the current channel.',
      }),
    ),
    timing: t.Optional(InvideoTimingSchema),
  },
  { description: 'LINT.IfChange Describes an invideo branding.' },
)

export const LevelDetailsSchema = t.Object({
  displayName: t.Optional(
    t.String({ description: 'The name that should be used when referring to this level.' }),
  ),
})

export const MonitorStreamInfoSchema = t.Object(
  {
    broadcastStreamDelayMs: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If you have set the enableMonitorStream property to true, then this property determines the length of the live broadcast delay.',
      }),
    ),
    embedHtml: t.Optional(
      t.String({ description: 'HTML code that embeds a player that plays the monitor stream.' }),
    ),
    enableMonitorStream: t.Optional(
      t.Boolean({
        description:
          "This value determines whether the monitor stream is enabled for the broadcast. If the monitor stream is enabled, then YouTube will broadcast the event content on a special stream intended only for the broadcaster's consumption. The broadcaster can use the stream to review the event content and also to identify the optimal times to insert cuepoints. You need to set this value to true if you intend to have a broadcast delay for your event. *Note:* This property cannot be updated once the broadcast is in the testing or live state.",
      }),
    ),
  },
  { description: 'Settings and Info of the monitor stream' },
)

export const LiveBroadcastContentDetailsSchema = t.Object(
  {
    boundStreamId: t.Optional(
      t.String({
        description: 'This value uniquely identifies the live stream bound to the broadcast.',
      }),
    ),
    boundStreamLastUpdateTimeMs: t.Optional(
      t.Date({
        description:
          'The date and time that the live stream referenced by boundStreamId was last updated.',
      }),
    ),
    closedCaptionsType: t.Optional(
      t.UnionEnum(
        [
          'closedCaptionsTypeUnspecified',
          'closedCaptionsDisabled',
          'closedCaptionsHttpPost',
          'closedCaptionsEmbedded',
        ],
        { default: undefined },
      ),
    ),
    enableAutoStart: t.Optional(
      t.Boolean({
        description:
          'This setting indicates whether auto start is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
      }),
    ),
    enableAutoStop: t.Optional(
      t.Boolean({
        description:
          'This setting indicates whether auto stop is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
      }),
    ),
    enableClosedCaptions: t.Optional(
      t.Boolean({
        description:
          'This setting indicates whether HTTP POST closed captioning is enabled for this broadcast. The ingestion URL of the closed captions is returned through the liveStreams API. This is mutually exclusive with using the closed_captions_type property, and is equivalent to setting closed_captions_type to CLOSED_CAPTIONS_HTTP_POST.',
        deprecated: true,
      }),
    ),
    enableContentEncryption: t.Optional(
      t.Boolean({
        description:
          'This setting indicates whether YouTube should enable content encryption for the broadcast.',
      }),
    ),
    enableDvr: t.Optional(
      t.Boolean({
        description:
          "This setting determines whether viewers can access DVR controls while watching the video. DVR controls enable the viewer to control the video playback experience by pausing, rewinding, or fast forwarding content. The default value for this property is true. *Important:* You must set the value to true and also set the enableArchive property's value to true if you want to make playback available immediately after the broadcast ends.",
      }),
    ),
    enableEmbed: t.Optional(
      t.Boolean({
        description:
          'This setting indicates whether the broadcast video can be played in an embedded player. If you choose to archive the video (using the enableArchive property), this setting will also apply to the archived video.',
      }),
    ),
    enableLowLatency: t.Optional(
      t.Boolean({
        description: 'Indicates whether this broadcast has low latency enabled.',
        deprecated: true,
      }),
    ),
    latencyPreference: t.Optional(
      t.UnionEnum(['latencyPreferenceUnspecified', 'normal', 'low', 'ultraLow'], {
        description:
          'If both this and enable_low_latency are set, they must match. LATENCY_NORMAL should match enable_low_latency=false LATENCY_LOW should match enable_low_latency=true LATENCY_ULTRA_LOW should have enable_low_latency omitted.',
        default: undefined,
      }),
    ),
    mesh: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The mesh for projecting the video if projection is mesh. The mesh value must be a UTF-8 string containing the base-64 encoding of 3D mesh data that follows the Spherical Video V2 RFC specification for an mshp box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.',
      }),
    ),
    monitorStream: t.Optional(MonitorStreamInfoSchema),
    projection: t.Optional(
      t.UnionEnum(['projectionUnspecified', 'rectangular', '360', 'mesh'], {
        description: 'The projection format of this broadcast. This defaults to rectangular.',
        default: undefined,
      }),
    ),
    recordFromStart: t.Optional(
      t.Boolean({
        description:
          "Automatically start recording after the event goes live. The default value for this property is true. *Important:* You must also set the enableDvr property's value to true if you want the playback to be available immediately after the broadcast ends. If you set this property's value to true but do not also set the enableDvr property to true, there may be a delay of around one day before the archived video will be available for playback.",
      }),
    ),
    startWithSlate: t.Optional(
      t.Boolean({
        description:
          "This setting indicates whether the broadcast should automatically begin with an in-stream slate when you update the broadcast's status to live. After updating the status, you then need to send a liveCuepoints.insert request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
      }),
    ),
    stereoLayout: t.Optional(
      t.UnionEnum(['stereoLayoutUnspecified', 'mono', 'leftRight', 'topBottom'], {
        description: 'The 3D stereo layout of this broadcast. This defaults to mono.',
        default: undefined,
      }),
    ),
  },
  { description: 'Detailed settings of a broadcast.' },
)

export const LiveBroadcastMonetizationDetailsSchema = t.Object(
  { cuepointSchedule: t.Optional(CuepointScheduleSchema) },
  { description: 'Monetization settings of a broadcast.' },
)

export const LiveBroadcastSnippetSchema = t.Object(
  {
    actualEndTime: t.Optional(
      t.Date({
        description:
          "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
      }),
    ),
    actualStartTime: t.Optional(
      t.Date({
        description:
          "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
      }),
    ),
    channelId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          "The broadcast's description. As with the title, you can set this field by modifying the broadcast resource or by setting the description field of the corresponding video resource.",
      }),
    ),
    isDefaultBroadcast: t.Optional(
      t.Boolean({
        description: 'Indicates whether this broadcast is the default broadcast. Internal only.',
      }),
    ),
    liveChatId: t.Optional(
      t.String({ description: 'The id of the live chat for this broadcast.' }),
    ),
    publishedAt: t.Optional(
      t.Date({
        description:
          "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
      }),
    ),
    scheduledEndTime: t.Optional(
      t.Date({ description: 'The date and time that the broadcast is scheduled to end.' }),
    ),
    scheduledStartTime: t.Optional(
      t.Date({ description: 'The date and time that the broadcast is scheduled to start.' }),
    ),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(
      t.String({
        description:
          "The broadcast's title. Note that the broadcast represents exactly one YouTube video. You can set this field by modifying the broadcast resource or by setting the title field of the corresponding video resource.",
      }),
    ),
  },
  { description: 'Basic broadcast information.' },
)

export const LiveBroadcastStatisticsSchema = t.Object(
  {
    concurrentViewers: t.Optional(
      t.String({
        description:
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
      }),
    ),
  },
  {
    description:
      'Statistics about the live broadcast. These represent a snapshot of the values at the time of the request. Statistics are only returned for live broadcasts.',
  },
)

export const LiveBroadcastStatusSchema = t.Object(
  {
    lifeCycleStatus: t.Optional(
      t.UnionEnum(
        [
          'lifeCycleStatusUnspecified',
          'created',
          'ready',
          'testing',
          'live',
          'complete',
          'revoked',
          'testStarting',
          'liveStarting',
        ],
        {
          description:
            "The broadcast's status. The status can be updated using the API's liveBroadcasts.transition method.",
          default: undefined,
        },
      ),
    ),
    liveBroadcastPriority: t.Optional(
      t.UnionEnum(['liveBroadcastPriorityUnspecified', 'low', 'normal', 'high'], {
        description: 'Priority of the live broadcast event (internal state).',
        default: undefined,
      }),
    ),
    madeForKids: t.Optional(
      t.Boolean({
        description:
          'Whether the broadcast is made for kids or not, decided by YouTube instead of the creator. This field is read only.',
      }),
    ),
    privacyStatus: t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private'], {
        description:
          "The broadcast's privacy status. Note that the broadcast represents exactly one YouTube video, so the privacy settings are identical to those supported for videos. In addition, you can set this field by modifying the broadcast resource or by setting the privacyStatus field of the corresponding video resource.",
        default: undefined,
      }),
    ),
    recordingStatus: t.Optional(
      t.UnionEnum(
        ['liveBroadcastRecordingStatusUnspecified', 'notRecording', 'recording', 'recorded'],
        { description: "The broadcast's recording status.", default: undefined },
      ),
    ),
    selfDeclaredMadeForKids: t.Optional(
      t.Boolean({
        description:
          'This field will be set to True if the creator declares the broadcast to be kids only: go/live-cw-work.',
      }),
    ),
  },
  { description: 'Live broadcast state.' },
)

export const LiveBroadcastSchema = t.Object(
  {
    contentDetails: t.Optional(LiveBroadcastContentDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube assigns to uniquely identify the broadcast.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
        default: 'youtube#liveBroadcast',
      }),
    ),
    monetizationDetails: t.Optional(LiveBroadcastMonetizationDetailsSchema),
    snippet: t.Optional(LiveBroadcastSnippetSchema),
    statistics: t.Optional(LiveBroadcastStatisticsSchema),
    status: t.Optional(LiveBroadcastStatusSchema),
  },
  {
    description:
      'A *liveBroadcast* resource represents an event that will be streamed, via live video, on YouTube.',
  },
)

export const LiveBroadcastListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(LiveBroadcastSchema, {
      description: 'A list of broadcasts that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcastListResponse".',
      default: 'youtube#liveBroadcastListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const LiveChatBanSnippetSchema = t.Object({
  banDurationSeconds: t.Optional(
    t.String({ description: 'The duration of a ban, only filled if the ban has type TEMPORARY.' }),
  ),
  bannedUserDetails: t.Optional(ChannelProfileDetailsSchema),
  liveChatId: t.Optional(t.String({ description: 'The chat this ban is pertinent to.' })),
  type: t.Optional(
    t.UnionEnum(['liveChatBanTypeUnspecified', 'permanent', 'temporary'], {
      description: 'The type of ban.',
      default: undefined,
    }),
  ),
})

export const LiveChatBanSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube assigns to uniquely identify the ban.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
        default: 'youtube#liveChatBan',
      }),
    ),
    snippet: t.Optional(LiveChatBanSnippetSchema),
  },
  { description: 'A `__liveChatBan__` resource represents a ban for a YouTube live chat.' },
)

export const LiveChatFanFundingEventDetailsSchema = t.Object({
  amountDisplayString: t.Optional(
    t.String({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    }),
  ),
  amountMicros: t.Optional(t.String({ description: 'The amount of the fund.' })),
  currency: t.Optional(t.String({ description: 'The currency in which the fund was made.' })),
  userComment: t.Optional(
    t.String({ description: 'The comment added by the user to this fan funding event.' }),
  ),
})

export const LiveChatGiftMembershipReceivedDetailsSchema = t.Object({
  associatedMembershipGiftingMessageId: t.Optional(
    t.String({
      description:
        "The ID of the membership gifting message that is related to this gift membership. This ID will always refer to a message whose type is 'membershipGiftingEvent'.",
    }),
  ),
  gifterChannelId: t.Optional(
    t.String({
      description:
        'The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.',
    }),
  ),
  memberLevelName: t.Optional(
    t.String({
      description:
        "The name of the Level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
})

export const LiveChatMemberMilestoneChatDetailsSchema = t.Object({
  memberLevelName: t.Optional(
    t.String({
      description:
        "The name of the Level at which the viever is a member. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
  memberMonth: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The total amount of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months as is being displayed to YouTube users.',
    }),
  ),
  userComment: t.Optional(
    t.String({
      description:
        'The comment added by the member to this Member Milestone Chat. This field is empty for messages without a comment from the member.',
    }),
  ),
})

export const LiveChatMembershipGiftingDetailsSchema = t.Object({
  giftMembershipsCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of gift memberships purchased by the user.',
    }),
  ),
  giftMembershipsLevelName: t.Optional(
    t.String({
      description:
        "The name of the level of the gift memberships purchased by the user. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
})

export const LiveChatMessageAuthorDetailsSchema = t.Object({
  channelId: t.Optional(t.String({ description: 'The YouTube channel ID.' })),
  channelUrl: t.Optional(t.String({ description: "The channel's URL." })),
  displayName: t.Optional(t.String({ description: "The channel's display name." })),
  isChatModerator: t.Optional(
    t.Boolean({ description: 'Whether the author is a moderator of the live chat.' }),
  ),
  isChatOwner: t.Optional(
    t.Boolean({ description: 'Whether the author is the owner of the live chat.' }),
  ),
  isChatSponsor: t.Optional(
    t.Boolean({ description: 'Whether the author is a sponsor of the live chat.' }),
  ),
  isVerified: t.Optional(
    t.Boolean({ description: "Whether the author's identity has been verified by YouTube." }),
  ),
  profileImageUrl: t.Optional(t.String({ description: "The channels's avatar URL." })),
})

export const LiveChatMessageDeletedDetailsSchema = t.Object({
  deletedMessageId: t.Optional(t.String()),
})

export const LiveChatMessageRetractedDetailsSchema = t.Object({
  retractedMessageId: t.Optional(t.String()),
})

export const LiveChatNewSponsorDetailsSchema = t.Object({
  isUpgrade: t.Optional(
    t.Boolean({
      description:
        'If the viewer just had upgraded from a lower level. For viewers that were not members at the time of purchase, this field is false.',
    }),
  ),
  memberLevelName: t.Optional(
    t.String({
      description:
        "The name of the Level that the viewer just had joined. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
})

export const LiveChatPollDetailsPollMetadataPollOptionSchema = t.Object({
  optionText: t.Optional(t.String()),
  tally: t.Optional(t.String()),
})

export const LiveChatPollDetailsPollMetadataSchema = t.Object({
  options: t.Optional(
    t.Array(LiveChatPollDetailsPollMetadataPollOptionSchema, {
      description: 'The options will be returned in the order that is displayed in 1P',
    }),
  ),
  questionText: t.Optional(t.String()),
})

export const LiveChatPollDetailsSchema = t.Object({
  metadata: t.Optional(LiveChatPollDetailsPollMetadataSchema),
  status: t.Optional(t.UnionEnum(['unknown', 'active', 'closed'], { default: undefined })),
})

export const LiveChatSuperChatDetailsSchema = t.Object({
  amountDisplayString: t.Optional(
    t.String({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    }),
  ),
  amountMicros: t.Optional(
    t.String({
      description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
    }),
  ),
  currency: t.Optional(t.String({ description: 'The currency in which the purchase was made.' })),
  tier: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
    }),
  ),
  userComment: t.Optional(
    t.String({ description: 'The comment added by the user to this Super Chat event.' }),
  ),
})

export const SuperStickerMetadataSchema = t.Object({
  altText: t.Optional(
    t.String({
      description:
        'Internationalized alt text that describes the sticker image and any animation associated with it.',
    }),
  ),
  altTextLanguage: t.Optional(
    t.String({
      description: 'Specifies the localization language in which the alt text is returned.',
    }),
  ),
  stickerId: t.Optional(
    t.String({
      description:
        'Unique identifier of the Super Sticker. This is a shorter form of the alt_text that includes pack name and a recognizable characteristic of the sticker.',
    }),
  ),
})

export const LiveChatSuperStickerDetailsSchema = t.Object({
  amountDisplayString: t.Optional(
    t.String({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    }),
  ),
  amountMicros: t.Optional(
    t.String({
      description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
    }),
  ),
  currency: t.Optional(t.String({ description: 'The currency in which the purchase was made.' })),
  superStickerMetadata: t.Optional(SuperStickerMetadataSchema),
  tier: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
    }),
  ),
})

export const LiveChatTextMessageDetailsSchema = t.Object({
  messageText: t.Optional(t.String({ description: "The user's message." })),
})

export const LiveChatUserBannedMessageDetailsSchema = t.Object({
  banDurationSeconds: t.Optional(
    t.String({
      description:
        'The duration of the ban. This property is only present if the banType is temporary.',
    }),
  ),
  banType: t.Optional(
    t.UnionEnum(['permanent', 'temporary'], {
      description: 'The type of ban.',
      default: undefined,
    }),
  ),
  bannedUserDetails: t.Optional(ChannelProfileDetailsSchema),
})

export const LiveChatMessageSnippetSchema = t.Object(
  {
    authorChannelId: t.Optional(
      t.String({
        description:
          'The ID of the user that authored this message, this field is not always filled. textMessageEvent - the user that wrote the message fanFundingEvent - the user that funded the broadcast newSponsorEvent - the user that just became a sponsor memberMilestoneChatEvent - the member that sent the message membershipGiftingEvent - the user that made the purchase giftMembershipReceivedEvent - the user that received the gift membership messageDeletedEvent - the moderator that took the action messageRetractedEvent - the author that retracted their message userBannedEvent - the moderator that took the action superChatEvent - the user that made the purchase superStickerEvent - the user that made the purchase pollEvent - the user that created the poll',
      }),
    ),
    displayMessage: t.Optional(
      t.String({
        description:
          'Contains a string that can be displayed to the user. If this field is not present the message is silent, at the moment only messages of type TOMBSTONE and CHAT_ENDED_EVENT are silent.',
      }),
    ),
    fanFundingEventDetails: t.Optional(LiveChatFanFundingEventDetailsSchema),
    giftMembershipReceivedDetails: t.Optional(LiveChatGiftMembershipReceivedDetailsSchema),
    hasDisplayContent: t.Optional(
      t.Boolean({
        description: 'Whether the message has display content that should be displayed to users.',
      }),
    ),
    liveChatId: t.Optional(t.String()),
    memberMilestoneChatDetails: t.Optional(LiveChatMemberMilestoneChatDetailsSchema),
    membershipGiftingDetails: t.Optional(LiveChatMembershipGiftingDetailsSchema),
    messageDeletedDetails: t.Optional(LiveChatMessageDeletedDetailsSchema),
    messageRetractedDetails: t.Optional(LiveChatMessageRetractedDetailsSchema),
    newSponsorDetails: t.Optional(LiveChatNewSponsorDetailsSchema),
    pollDetails: t.Optional(LiveChatPollDetailsSchema),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time when the message was orignally published.' }),
    ),
    superChatDetails: t.Optional(LiveChatSuperChatDetailsSchema),
    superStickerDetails: t.Optional(LiveChatSuperStickerDetailsSchema),
    textMessageDetails: t.Optional(LiveChatTextMessageDetailsSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'invalidType',
          'textMessageEvent',
          'tombstone',
          'fanFundingEvent',
          'chatEndedEvent',
          'sponsorOnlyModeStartedEvent',
          'sponsorOnlyModeEndedEvent',
          'newSponsorEvent',
          'memberMilestoneChatEvent',
          'membershipGiftingEvent',
          'giftMembershipReceivedEvent',
          'messageDeletedEvent',
          'messageRetractedEvent',
          'userBannedEvent',
          'superChatEvent',
          'superStickerEvent',
          'pollEvent',
        ],
        {
          description:
            'The type of message, this will always be present, it determines the contents of the message as well as which fields will be present.',
          default: undefined,
        },
      ),
    ),
    userBannedDetails: t.Optional(LiveChatUserBannedMessageDetailsSchema),
  },
  { description: 'Next ID: 34' },
)

export const LiveChatMessageSchema = t.Object(
  {
    authorDetails: t.Optional(LiveChatMessageAuthorDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube assigns to uniquely identify the message.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
        default: 'youtube#liveChatMessage',
      }),
    ),
    snippet: t.Optional(LiveChatMessageSnippetSchema),
  },
  { description: 'A *liveChatMessage* resource represents a chat message in a YouTube Live Chat.' },
)

export const LiveChatMessageListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(t.Array(LiveChatMessageSchema)),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessageListResponse".',
      default: 'youtube#liveChatMessageListResponse',
    }),
  ),
  nextPageToken: t.Optional(t.String()),
  offlineAt: t.Optional(
    t.Date({ description: 'The date and time when the underlying stream went offline.' }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  pollingIntervalMillis: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The amount of time the client should wait before polling again.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const LiveChatModeratorSnippetSchema = t.Object({
  liveChatId: t.Optional(
    t.String({ description: 'The ID of the live chat this moderator can act on.' }),
  ),
  moderatorDetails: t.Optional(ChannelProfileDetailsSchema),
})

export const LiveChatModeratorSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube assigns to uniquely identify the moderator.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
        default: 'youtube#liveChatModerator',
      }),
    ),
    snippet: t.Optional(LiveChatModeratorSnippetSchema),
  },
  {
    description:
      'A *liveChatModerator* resource represents a moderator for a YouTube live chat. A chat moderator has the ability to ban/unban users from a chat, remove message, etc.',
  },
)

export const LiveChatModeratorListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(LiveChatModeratorSchema, {
      description: 'A list of moderators that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModeratorListResponse".',
      default: 'youtube#liveChatModeratorListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const LiveStreamContentDetailsSchema = t.Object(
  {
    closedCaptionsIngestionUrl: t.Optional(
      t.String({
        description: 'The ingestion URL where the closed captions of this stream are sent.',
      }),
    ),
    isReusable: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. If you set this value to false, then the stream will not be reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: - A non-reusable stream can only be bound to one broadcast. - A non-reusable stream might be deleted by an automated process after the broadcast ends. - The liveStreams.list method does not list non-reusable streams if you call the method and set the mine parameter to true. The only way to use that method to retrieve the resource for a non-reusable stream is to use the id parameter to identify the stream. ',
      }),
    ),
  },
  { description: 'Detailed settings of a stream.' },
)

export const LiveStreamSnippetSchema = t.Object({
  channelId: t.Optional(
    t.String({
      description:
        'The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.',
    }),
  ),
  description: t.Optional(
    t.String({
      description: "The stream's description. The value cannot be longer than 10000 characters.",
    }),
  ),
  isDefaultStream: t.Optional(t.Boolean()),
  publishedAt: t.Optional(
    t.Date({ description: 'The date and time that the stream was created.' }),
  ),
  title: t.Optional(
    t.String({
      description: "The stream's title. The value must be between 1 and 128 characters long.",
    }),
  ),
})

export const LiveStreamConfigurationIssueSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'The long-form description of the issue and how to resolve it.' }),
  ),
  reason: t.Optional(t.String({ description: 'The short-form reason for this issue.' })),
  severity: t.Optional(
    t.UnionEnum(['info', 'warning', 'error'], {
      description: 'How severe this issue is to the stream.',
      default: undefined,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'gopSizeOver',
        'gopSizeLong',
        'gopSizeShort',
        'openGop',
        'badContainer',
        'audioBitrateHigh',
        'audioBitrateLow',
        'audioSampleRate',
        'bitrateHigh',
        'bitrateLow',
        'audioCodec',
        'videoCodec',
        'noAudioStream',
        'noVideoStream',
        'multipleVideoStreams',
        'multipleAudioStreams',
        'audioTooManyChannels',
        'interlacedVideo',
        'frameRateHigh',
        'resolutionMismatch',
        'videoCodecMismatch',
        'videoInterlaceMismatch',
        'videoProfileMismatch',
        'videoBitrateMismatch',
        'framerateMismatch',
        'gopMismatch',
        'audioSampleRateMismatch',
        'audioStereoMismatch',
        'audioCodecMismatch',
        'audioBitrateMismatch',
        'videoResolutionSuboptimal',
        'videoResolutionUnsupported',
        'videoIngestionStarved',
        'videoIngestionFasterThanRealtime',
      ],
      { description: 'The kind of error happening.', default: undefined },
    ),
  ),
})

export const LiveStreamHealthStatusSchema = t.Object({
  configurationIssues: t.Optional(
    t.Array(LiveStreamConfigurationIssueSchema, {
      description: 'The configurations issues on this stream',
    }),
  ),
  lastUpdateTimeSeconds: t.Optional(
    t.String({ description: 'The last time this status was updated (in seconds)' }),
  ),
  status: t.Optional(
    t.UnionEnum(['good', 'ok', 'bad', 'noData', 'revoked'], {
      description: 'The status code of this stream',
      default: undefined,
    }),
  ),
})

export const LiveStreamStatusSchema = t.Object(
  {
    healthStatus: t.Optional(LiveStreamHealthStatusSchema),
    streamStatus: t.Optional(
      t.UnionEnum(['created', 'ready', 'active', 'inactive', 'error'], { default: undefined }),
    ),
  },
  { description: 'Brief description of the live stream status.' },
)

export const LiveStreamSchema = t.Object(
  {
    cdn: t.Optional(CdnSettingsSchema),
    contentDetails: t.Optional(LiveStreamContentDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube assigns to uniquely identify the stream.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
        default: 'youtube#liveStream',
      }),
    ),
    snippet: t.Optional(LiveStreamSnippetSchema),
    status: t.Optional(LiveStreamStatusSchema),
  },
  { description: 'A live stream describes a live ingestion point.' },
)

export const LiveStreamListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(LiveStreamSchema, {
      description: 'A list of live streams that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStreamListResponse".',
      default: 'youtube#liveStreamListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const MembershipsDurationSchema = t.Object({
  memberSince: t.Optional(
    t.String({
      description: 'The date and time when the user became a continuous member across all levels.',
    }),
  ),
  memberTotalDurationMonths: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The cumulative time the user has been a member across all levels in complete months (the time is rounded down to the nearest integer).',
    }),
  ),
})

export const MembershipsDurationAtLevelSchema = t.Object({
  level: t.Optional(t.String({ description: 'Pricing level ID.' })),
  memberSince: t.Optional(
    t.String({
      description:
        'The date and time when the user became a continuous member for the given level.',
    }),
  ),
  memberTotalDurationMonths: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The cumulative time the user has been a member for the given level in complete months (the time is rounded down to the nearest integer).',
    }),
  ),
})

export const MembershipsDetailsSchema = t.Object({
  accessibleLevels: t.Optional(
    t.Array(t.String(), {
      description:
        'Ids of all levels that the user has access to. This includes the currently active level and all other levels that are included because of a higher purchase.',
    }),
  ),
  highestAccessibleLevel: t.Optional(
    t.String({ description: 'Id of the highest level that the user has access to at the moment.' }),
  ),
  highestAccessibleLevelDisplayName: t.Optional(
    t.String({
      description: 'Display name for the highest level that the user has access to at the moment.',
    }),
  ),
  membershipsDuration: t.Optional(MembershipsDurationSchema),
  membershipsDurationAtLevels: t.Optional(
    t.Array(MembershipsDurationAtLevelSchema, {
      description: 'Data about memberships duration on particular pricing levels.',
    }),
  ),
})

export const MemberSnippetSchema = t.Object({
  creatorChannelId: t.Optional(
    t.String({ description: "The id of the channel that's offering memberships." }),
  ),
  memberDetails: t.Optional(ChannelProfileDetailsSchema),
  membershipsDetails: t.Optional(MembershipsDetailsSchema),
})

export const MemberSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#member".',
        default: 'youtube#member',
      }),
    ),
    snippet: t.Optional(MemberSnippetSchema),
  },
  {
    description:
      'A *member* resource represents a member for a YouTube channel. A member provides recurring monetary support to a creator and receives special benefits.',
  },
)

export const MemberListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(MemberSchema, { description: 'A list of members that match the request criteria.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#memberListResponse".',
      default: 'youtube#memberListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const MembershipsLevelSnippetSchema = t.Object({
  creatorChannelId: t.Optional(
    t.String({ description: "The id of the channel that's offering channel memberships." }),
  ),
  levelDetails: t.Optional(LevelDetailsSchema),
})

export const MembershipsLevelSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({
        description: 'The ID that YouTube assigns to uniquely identify the memberships level.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
        default: 'youtube#membershipsLevel',
      }),
    ),
    snippet: t.Optional(MembershipsLevelSnippetSchema),
  },
  {
    description:
      'A *membershipsLevel* resource represents an offer made by YouTube creators for their fans. Users can become members of the channel by joining one of the available levels. They will provide recurring monetary support and receives special benefits.',
  },
)

export const MembershipsLevelListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(MembershipsLevelSchema, {
      description: 'A list of pricing levels offered by a creator to the fans.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
      default: 'youtube#membershipsLevelListResponse',
    }),
  ),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const PlaylistContentDetailsSchema = t.Object({
  itemCount: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The number of videos in the playlist.',
    }),
  ),
})

export const PlaylistLocalizationSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: "The localized strings for playlist's description." }),
    ),
    title: t.Optional(t.String({ description: "The localized strings for playlist's title." })),
  },
  { description: 'Playlist localization setting' },
)

export const PlaylistPlayerSchema = t.Object({
  embedHtml: t.Optional(
    t.String({ description: 'An <iframe> tag that embeds a player that will play the playlist.' }),
  ),
})

export const PlaylistSnippetSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that published the playlist.',
      }),
    ),
    channelTitle: t.Optional(
      t.String({ description: 'The channel title of the channel that the video belongs to.' }),
    ),
    defaultLanguage: t.Optional(
      t.String({ description: "The language of the playlist's default title and description." }),
    ),
    description: t.Optional(t.String({ description: "The playlist's description." })),
    localized: t.Optional(PlaylistLocalizationSchema),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time that the playlist was created.' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Keyword tags associated with the playlist.',
        deprecated: true,
      }),
    ),
    thumbnailVideoId: t.Optional(
      t.String({
        description:
          'Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.',
      }),
    ),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(t.String({ description: "The playlist's title." })),
  },
  { description: 'Basic details about a playlist, including title, description and thumbnails.' },
)

export const PlaylistStatusSchema = t.Object({
  privacyStatus: t.Optional(
    t.UnionEnum(['public', 'unlisted', 'private'], {
      description: "The playlist's privacy status.",
      default: undefined,
    }),
  ),
})

export const PlaylistSchema = t.Object(
  {
    contentDetails: t.Optional(PlaylistContentDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the playlist.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
        default: 'youtube#playlist',
      }),
    ),
    localizations: t.Optional(
      t.Record(t.String(), PlaylistLocalizationSchema, {
        description: 'Localizations for different languages',
      }),
    ),
    player: t.Optional(PlaylistPlayerSchema),
    snippet: t.Optional(PlaylistSnippetSchema),
    status: t.Optional(PlaylistStatusSchema),
  },
  {
    description:
      "A *playlist* resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. A playlist can contain up to 200 videos, and YouTube does not limit the number of playlists that each user creates. By default, playlists are publicly visible to other users, but playlists can be public or private. YouTube also uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods.",
  },
)

export const PlaylistImageSnippetSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The image height.',
      }),
    ),
    playlistId: t.Optional(
      t.String({ description: 'The Playlist ID of the playlist this image is associated with.' }),
    ),
    type: t.Optional(t.Literal('hero', { description: 'The image type.' })),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The image width.',
      }),
    ),
  },
  {
    description:
      "A *playlistImage* resource identifies another resource, such as a image, that is associated with a playlist. In addition, the playlistImage resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistImages.list method to retrieve image data for any of those playlists. You can also add or remove images from those lists by calling the playlistImages.insert and playlistImages.delete methods.",
  },
)

export const PlaylistImageSchema = t.Object({
  id: t.Optional(
    t.String({ description: 'Identifies this resource (playlist id and image type).' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
      default: 'youtube#playlistImage',
    }),
  ),
  snippet: t.Optional(PlaylistImageSnippetSchema),
})

export const PlaylistImageListResponseSchema = t.Object({
  items: t.Optional(t.Array(PlaylistImageSchema)),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImageListResponse".',
      default: 'youtube#playlistImageListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
})

export const PlaylistItemContentDetailsSchema = t.Object({
  endAt: t.Optional(
    t.String({
      description:
        'The time, measured in seconds from the start of the video, when the video should stop playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) By default, assume that the video.endTime is the end of the video.',
      deprecated: true,
    }),
  ),
  note: t.Optional(t.String({ description: 'A user-generated note for this item.' })),
  startAt: t.Optional(
    t.String({
      description:
        'The time, measured in seconds from the start of the video, when the video should start playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) The default value is 0.',
      deprecated: true,
    }),
  ),
  videoId: t.Optional(
    t.String({
      description:
        'The ID that YouTube uses to uniquely identify a video. To retrieve the video resource, set the id query parameter to this value in your API request.',
    }),
  ),
  videoPublishedAt: t.Optional(
    t.Date({ description: 'The date and time that the video was published to YouTube.' }),
  ),
})

export const PlaylistItemSnippetSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the user that added the item to the playlist.',
      }),
    ),
    channelTitle: t.Optional(
      t.String({ description: 'Channel title for the channel that the playlist item belongs to.' }),
    ),
    description: t.Optional(t.String({ description: "The item's description." })),
    playlistId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify thGe playlist that the playlist item is in.',
      }),
    ),
    position: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The order in which the item appears in the playlist. The value uses a zero-based index, so the first item has a position of 0, the second item has a position of 1, and so forth.',
      }),
    ),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time that the item was added to the playlist.' }),
    ),
    resourceId: t.Optional(ResourceIdSchema),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(t.String({ description: "The item's title." })),
    videoOwnerChannelId: t.Optional(
      t.String({ description: 'Channel id for the channel this video belongs to.' }),
    ),
    videoOwnerChannelTitle: t.Optional(
      t.String({ description: 'Channel title for the channel this video belongs to.' }),
    ),
  },
  {
    description:
      'Basic details about a playlist, including title, description and thumbnails. Basic details of a YouTube Playlist item provided by the author. Next ID: 15',
  },
)

export const PlaylistItemStatusSchema = t.Object(
  {
    privacyStatus: t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private'], {
        description: "This resource's privacy status.",
        default: undefined,
      }),
    ),
  },
  { description: "Information about the playlist item's privacy status." },
)

export const PlaylistItemSchema = t.Object(
  {
    contentDetails: t.Optional(PlaylistItemContentDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the playlist item.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
        default: 'youtube#playlistItem',
      }),
    ),
    snippet: t.Optional(PlaylistItemSnippetSchema),
    status: t.Optional(PlaylistItemStatusSchema),
  },
  {
    description:
      "A *playlistItem* resource identifies another resource, such as a video, that is included in a playlist. In addition, the playlistItem resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods. For example, if a user gives a positive rating to a video, you would insert that video into the liked videos playlist for that user's channel.",
  },
)

export const PlaylistItemListResponseSchema = t.Object({
  etag: t.Optional(t.String()),
  eventId: t.Optional(
    t.String({ description: 'Serialized EventId of the request which produced this response.' }),
  ),
  items: t.Optional(
    t.Array(PlaylistItemSchema, {
      description: 'A list of playlist items that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItemListResponse". Etag of this resource.',
      default: 'youtube#playlistItemListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(t.String({ description: 'The visitorId identifies the visitor.' })),
})

export const PlaylistListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(PlaylistSchema, { description: 'A list of playlists that match the request criteria' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistListResponse".',
      default: 'youtube#playlistListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const SearchResultSnippetSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description:
          'The value that YouTube uses to uniquely identify the channel that published the resource that the search result identifies.',
      }),
    ),
    channelTitle: t.Optional(
      t.String({
        description:
          'The title of the channel that published the resource that the search result identifies.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the search result.' })),
    liveBroadcastContent: t.Optional(
      t.UnionEnum(['none', 'upcoming', 'live', 'completed'], {
        description:
          'It indicates if the resource (video or channel) has upcoming/active live broadcast content. Or it\'s "none" if there is not any upcoming/active live broadcasts.',
        default: undefined,
      }),
    ),
    publishedAt: t.Optional(
      t.Date({
        description:
          'The creation date and time of the resource that the search result identifies.',
      }),
    ),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(t.String({ description: 'The title of the search result.' })),
  },
  {
    description:
      'Basic details about a search result, including title, description and thumbnails of the item referenced by the search result.',
  },
)

export const SearchResultSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(ResourceIdSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#searchResult".',
        default: 'youtube#searchResult',
      }),
    ),
    snippet: t.Optional(SearchResultSnippetSchema),
  },
  {
    description:
      'A search result contains information about a YouTube video, channel, or playlist that matches the search parameters specified in an API request. While a search result points to a uniquely identifiable resource, like a video, it does not have its own persistent data.',
  },
)

export const SearchListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({ description: 'Serialized EventId of the request which produced this response.' }),
  ),
  items: t.Optional(
    t.Array(SearchResultSchema, { description: 'Pagination information for token pagination.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#searchListResponse".',
      default: 'youtube#searchListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  regionCode: t.Optional(t.String()),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(t.String({ description: 'The visitorId identifies the visitor.' })),
})

export const SubscriptionContentDetailsSchema = t.Object(
  {
    activityType: t.Optional(
      t.UnionEnum(['subscriptionActivityTypeUnspecified', 'all', 'uploads'], {
        description: 'The type of activity this subscription is for (only uploads, everything).',
        default: undefined,
      }),
    ),
    newItemCount: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The number of new items in the subscription since its content was last read.',
      }),
    ),
    totalItemCount: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The approximate number of items that the subscription points to.',
      }),
    ),
  },
  { description: 'Details about the content to witch a subscription refers.' },
)

export const SubscriptionSnippetSchema = t.Object(
  {
    channelId: t.Optional(
      t.String({
        description: "The ID that YouTube uses to uniquely identify the subscriber's channel.",
      }),
    ),
    channelTitle: t.Optional(
      t.String({ description: 'Channel title for the channel that the subscription belongs to.' }),
    ),
    description: t.Optional(t.String({ description: "The subscription's details." })),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time that the subscription was created.' }),
    ),
    resourceId: t.Optional(ResourceIdSchema),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(t.String({ description: "The subscription's title." })),
  },
  {
    description:
      'Basic details about a subscription, including title, description and thumbnails of the subscribed item.',
  },
)

export const SubscriptionSubscriberSnippetSchema = t.Object(
  {
    channelId: t.Optional(t.String({ description: 'The channel ID of the subscriber.' })),
    description: t.Optional(t.String({ description: 'The description of the subscriber.' })),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(t.String({ description: 'The title of the subscriber.' })),
  },
  {
    description:
      "Basic details about a subscription's subscriber including title, description, channel ID and thumbnails.",
  },
)

export const SubscriptionSchema = t.Object(
  {
    contentDetails: t.Optional(SubscriptionContentDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the subscription.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
        default: 'youtube#subscription',
      }),
    ),
    snippet: t.Optional(SubscriptionSnippetSchema),
    subscriberSnippet: t.Optional(SubscriptionSubscriberSnippetSchema),
  },
  {
    description:
      'A *subscription* resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.',
  },
)

export const SubscriptionListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(SubscriptionSchema, {
      description: 'A list of subscriptions that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#subscriptionListResponse".',
      default: 'youtube#subscriptionListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const SuperChatEventSnippetSchema = t.Object({
  amountMicros: t.Optional(
    t.String({
      description:
        'The purchase amount, in micros of the purchase currency. e.g., 1 is represented as 1000000.',
    }),
  ),
  channelId: t.Optional(t.String({ description: 'Channel id where the event occurred.' })),
  commentText: t.Optional(
    t.String({ description: 'The text contents of the comment left by the user.' }),
  ),
  createdAt: t.Optional(t.Date({ description: 'The date and time when the event occurred.' })),
  currency: t.Optional(
    t.String({ description: 'The currency in which the purchase was made. ISO 4217.' }),
  ),
  displayString: t.Optional(
    t.String({
      description:
        'A rendered string that displays the purchase amount and currency (e.g., "$1.00"). The string is rendered for the given language.',
    }),
  ),
  isSuperStickerEvent: t.Optional(
    t.Boolean({ description: 'True if this event is a Super Sticker event.' }),
  ),
  messageType: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The tier for the paid message, which is based on the amount of money spent to purchase the message.',
    }),
  ),
  superStickerMetadata: t.Optional(SuperStickerMetadataSchema),
  supporterDetails: t.Optional(ChannelProfileDetailsSchema),
})

export const SuperChatEventSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({
        description: 'The ID that YouTube assigns to uniquely identify the Super Chat event.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEvent"`.',
        default: 'youtube#superChatEvent',
      }),
    ),
    snippet: t.Optional(SuperChatEventSnippetSchema),
  },
  {
    description:
      'A `__superChatEvent__` resource represents a Super Chat purchase on a YouTube channel.',
  },
)

export const SuperChatEventListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(SuperChatEventSchema, {
      description: 'A list of Super Chat purchases that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#superChatEventListResponse".',
      default: 'youtube#superChatEventListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const TestItemTestItemSnippetSchema = t.Object({})

export const TestItemSchema = t.Object({
  featuredPart: t.Optional(t.Boolean()),
  gaia: t.Optional(t.String()),
  id: t.Optional(t.String()),
  snippet: t.Optional(TestItemTestItemSnippetSchema),
})

export const ThirdPartyLinkSnippetSchema = t.Object(
  {
    channelToStoreLink: t.Optional(ChannelToStoreLinkDetailsSchema),
    type: t.Optional(
      t.UnionEnum(['linkUnspecified', 'channelToStoreLink'], {
        description: 'Type of the link named after the entities that are being linked.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Basic information about a third party account link, including its type and type-specific information.',
  },
)

export const ThirdPartyLinkStatusSchema = t.Object(
  {
    linkStatus: t.Optional(
      t.UnionEnum(['unknown', 'failed', 'pending', 'linked'], { default: undefined }),
    ),
  },
  {
    description:
      'The third-party link status object contains information about the status of the link.',
  },
)

export const ThirdPartyLinkSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
        default: 'youtube#thirdPartyLink',
      }),
    ),
    linkingToken: t.Optional(
      t.String({
        description:
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
      }),
    ),
    snippet: t.Optional(ThirdPartyLinkSnippetSchema),
    status: t.Optional(ThirdPartyLinkStatusSchema),
  },
  {
    description:
      'A *third party account link* resource represents a link between a YouTube account or a channel and an account on a third-party service.',
  },
)

export const ThirdPartyLinkListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  items: t.Optional(t.Array(ThirdPartyLinkSchema)),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLinkListResponse".',
      default: 'youtube#thirdPartyLinkListResponse',
    }),
  ),
})

export const ThumbnailSetResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(t.Array(ThumbnailDetailsSchema, { description: 'A list of thumbnails.' })),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#thumbnailSetResponse".',
      default: 'youtube#thumbnailSetResponse',
    }),
  ),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const VideoAgeGatingSchema = t.Object({
  alcoholContent: t.Optional(
    t.Boolean({
      description:
        'Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.',
    }),
  ),
  restricted: t.Optional(
    t.Boolean({
      description:
        "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
    }),
  ),
  videoGameRating: t.Optional(
    t.UnionEnum(['anyone', 'm15Plus', 'm16Plus', 'm17Plus'], {
      description: 'Video game rating, if any.',
      default: undefined,
    }),
  ),
})

export const VideoContentDetailsRegionRestrictionSchema = t.Object(
  {
    allowed: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.',
      }),
    ),
    blocked: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.',
      }),
    ),
  },
  { description: 'DEPRECATED Region restriction of the video.' },
)

export const VideoContentDetailsSchema = t.Object(
  {
    caption: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'The value of captions indicates whether the video has captions or not.',
        default: undefined,
      }),
    ),
    contentRating: t.Optional(ContentRatingSchema),
    countryRestriction: t.Optional(AccessPolicySchema),
    definition: t.Optional(
      t.UnionEnum(['sd', 'hd'], {
        description:
          'The value of definition indicates whether the video is available in high definition or only in standard definition.',
        default: undefined,
      }),
    ),
    dimension: t.Optional(
      t.String({
        description:
          'The value of dimension indicates whether the video is available in 3D or in 2D.',
      }),
    ),
    duration: t.Optional(
      t.String({
        description:
          'The length of the video. The tag value is an ISO 8601 duration in the format PT#M#S, in which the letters PT indicate that the value specifies a period of time, and the letters M and S refer to length in minutes and seconds, respectively. The # characters preceding the M and S letters are both integers that specify the number of minutes (or seconds) of the video. For example, a value of PT15M51S indicates that the video is 15 minutes and 51 seconds long.',
      }),
    ),
    hasCustomThumbnail: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.',
      }),
    ),
    licensedContent: t.Optional(
      t.Boolean({
        description:
          'The value of is_license_content indicates whether the video is licensed content.',
      }),
    ),
    projection: t.Optional(
      t.UnionEnum(['rectangular', '360'], {
        description: 'Specifies the projection format of the video.',
        default: undefined,
      }),
    ),
    regionRestriction: t.Optional(VideoContentDetailsRegionRestrictionSchema),
  },
  { description: 'Details about the content of a YouTube Video.' },
)

export const VideoFileDetailsAudioStreamSchema = t.Object(
  {
    bitrateBps: t.Optional(
      t.String({ description: "The audio stream's bitrate, in bits per second." }),
    ),
    channelCount: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The number of audio channels that the stream contains.',
      }),
    ),
    codec: t.Optional(t.String({ description: 'The audio codec that the stream uses.' })),
    vendor: t.Optional(
      t.String({
        description:
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
      }),
    ),
  },
  { description: 'Information about an audio stream.' },
)

export const VideoFileDetailsVideoStreamSchema = t.Object(
  {
    aspectRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
      }),
    ),
    bitrateBps: t.Optional(
      t.String({ description: "The video stream's bitrate, in bits per second." }),
    ),
    codec: t.Optional(t.String({ description: 'The video codec that the stream uses.' })),
    frameRateFps: t.Optional(
      t.Number({
        format: 'double',
        description: "The video stream's frame rate, in frames per second.",
      }),
    ),
    heightPixels: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: "The encoded video content's height in pixels.",
      }),
    ),
    rotation: t.Optional(
      t.UnionEnum(['none', 'clockwise', 'upsideDown', 'counterClockwise', 'other'], {
        description:
          'The amount that YouTube needs to rotate the original source content to properly display the video.',
        default: undefined,
      }),
    ),
    vendor: t.Optional(
      t.String({
        description:
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
      }),
    ),
    widthPixels: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as width_pixels / height_pixels.",
      }),
    ),
  },
  { description: 'Information about a video stream.' },
)

export const VideoFileDetailsSchema = t.Object(
  {
    audioStreams: t.Optional(
      t.Array(VideoFileDetailsAudioStreamSchema, {
        description:
          'A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.',
      }),
    ),
    bitrateBps: t.Optional(
      t.String({
        description:
          "The uploaded video file's combined (video and audio) bitrate in bits per second.",
      }),
    ),
    container: t.Optional(t.String({ description: "The uploaded video file's container format." })),
    creationTime: t.Optional(
      t.String({
        description:
          'The date and time when the uploaded video file was created. The value is specified in ISO 8601 format. Currently, the following ISO 8601 formats are supported: - Date only: YYYY-MM-DD - Naive time: YYYY-MM-DDTHH:MM:SS - Time with timezone: YYYY-MM-DDTHH:MM:SS+HH:MM ',
      }),
    ),
    durationMs: t.Optional(
      t.String({ description: 'The length of the uploaded video in milliseconds.' }),
    ),
    fileName: t.Optional(
      t.String({
        description:
          "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
      }),
    ),
    fileSize: t.Optional(
      t.String({
        description:
          "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
      }),
    ),
    fileType: t.Optional(
      t.UnionEnum(['video', 'audio', 'image', 'archive', 'document', 'project', 'other'], {
        description:
          "The uploaded file's type as detected by YouTube's video processing engine. Currently, YouTube only processes video files, but this field is present whether a video file or another type of file was uploaded.",
        default: undefined,
      }),
    ),
    videoStreams: t.Optional(
      t.Array(VideoFileDetailsVideoStreamSchema, {
        description:
          'A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.',
      }),
    ),
  },
  {
    description:
      'Describes original video file properties, including technical details about audio and video streams, but also metadata information like content length, digitization time, or geotagging information.',
  },
)

export const VideoLiveStreamingDetailsSchema = t.Object(
  {
    activeLiveChatId: t.Optional(
      t.String({
        description:
          'The ID of the currently active live chat attached to this video. This field is filled only if the video is a currently live broadcast that has live chat. Once the broadcast transitions to complete this field will be removed and the live chat closed down. For persistent broadcasts that live chat id will no longer be tied to this video but rather to the new video being displayed at the persistent page.',
      }),
    ),
    actualEndTime: t.Optional(
      t.Date({
        description:
          'The time that the broadcast actually ended. This value will not be available until the broadcast is over.',
      }),
    ),
    actualStartTime: t.Optional(
      t.Date({
        description:
          'The time that the broadcast actually started. This value will not be available until the broadcast begins.',
      }),
    ),
    concurrentViewers: t.Optional(
      t.String({
        description:
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
      }),
    ),
    scheduledEndTime: t.Optional(
      t.Date({
        description:
          'The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to contiue indefinitely.',
      }),
    ),
    scheduledStartTime: t.Optional(
      t.Date({ description: 'The time that the broadcast is scheduled to begin.' }),
    ),
  },
  { description: 'Details about the live streaming metadata.' },
)

export const VideoLocalizationSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: "Localized version of the video's description." }),
    ),
    title: t.Optional(t.String({ description: "Localized version of the video's title." })),
  },
  { description: 'Localized versions of certain video properties (e.g. title).' },
)

export const VideoMonetizationDetailsSchema = t.Object(
  { access: t.Optional(AccessPolicySchema) },
  { description: 'Details about monetization of a YouTube Video.' },
)

export const VideoPlayerSchema = t.Object(
  {
    embedHeight: t.Optional(t.String()),
    embedHtml: t.Optional(
      t.String({ description: 'An <iframe> tag that embeds a player that will play the video.' }),
    ),
    embedWidth: t.Optional(t.String({ description: 'The embed width' })),
  },
  { description: 'Player to be used for a video playback.' },
)

export const VideoProcessingDetailsProcessingProgressSchema = t.Object(
  {
    partsProcessed: t.Optional(
      t.String({
        description:
          'The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating: 100 * parts_processed / parts_total Note that since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, it is possible that the calculated progress could periodically decrease while YouTube processes a video.',
      }),
    ),
    partsTotal: t.Optional(
      t.String({
        description:
          'An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.',
      }),
    ),
    timeLeftMs: t.Optional(
      t.String({
        description:
          'An estimate of the amount of time, in millseconds, that YouTube needs to finish processing the video.',
      }),
    ),
  },
  { description: 'Video processing progress and completion time estimate.' },
)

export const VideoProcessingDetailsSchema = t.Object(
  {
    editorSuggestionsAvailability: t.Optional(
      t.String({
        description:
          'This value indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.',
      }),
    ),
    fileDetailsAvailability: t.Optional(
      t.String({
        description:
          "This value indicates whether file details are available for the uploaded video. You can retrieve a video's file details by requesting the fileDetails part in your videos.list() request.",
      }),
    ),
    processingFailureReason: t.Optional(
      t.UnionEnum(['uploadFailed', 'transcodeFailed', 'streamingFailed', 'other'], {
        description:
          "The reason that YouTube failed to process the video. This property will only have a value if the processingStatus property's value is failed.",
        default: undefined,
      }),
    ),
    processingIssuesAvailability: t.Optional(
      t.String({
        description:
          "This value indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the the video, warnings that explain video processing problems, or errors that cause video processing problems. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
      }),
    ),
    processingProgress: t.Optional(VideoProcessingDetailsProcessingProgressSchema),
    processingStatus: t.Optional(
      t.UnionEnum(['processing', 'succeeded', 'failed', 'terminated'], {
        description:
          "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
        default: undefined,
      }),
    ),
    tagSuggestionsAvailability: t.Optional(
      t.String({
        description:
          "This value indicates whether keyword (tag) suggestions are available for the video. Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
      }),
    ),
    thumbnailsAvailability: t.Optional(
      t.String({
        description:
          'This value indicates whether thumbnail images have been generated for the video.',
      }),
    ),
  },
  {
    description:
      'Describes processing status and progress and availability of some other Video resource parts.',
  },
)

export const VideoProjectDetailsSchema = t.Object(
  {},
  {
    description:
      'DEPRECATED. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
  },
)

export const VideoRecordingDetailsSchema = t.Object(
  {
    location: t.Optional(GeoPointSchema),
    locationDescription: t.Optional(
      t.String({
        description: 'The text description of the location where the video was recorded.',
      }),
    ),
    recordingDate: t.Optional(
      t.Date({ description: 'The date and time when the video was recorded.' }),
    ),
  },
  { description: 'Recording information associated with the video.' },
)

export const VideoSnippetSchema = t.Object(
  {
    categoryId: t.Optional(
      t.String({ description: 'The YouTube video category associated with the video.' }),
    ),
    channelId: t.Optional(
      t.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that the video was uploaded to.',
      }),
    ),
    channelTitle: t.Optional(
      t.String({ description: 'Channel title for the channel that the video belongs to.' }),
    ),
    defaultAudioLanguage: t.Optional(
      t.String({
        description:
          "The default_audio_language property specifies the language spoken in the video's default audio track.",
      }),
    ),
    defaultLanguage: t.Optional(
      t.String({ description: "The language of the videos's default snippet." }),
    ),
    description: t.Optional(
      t.String({
        description:
          "The video's description. @mutable youtube.videos.insert youtube.videos.update",
      }),
    ),
    liveBroadcastContent: t.Optional(
      t.UnionEnum(['none', 'upcoming', 'live', 'completed'], {
        description:
          'Indicates if the video is an upcoming/active live broadcast. Or it\'s "none" if the video is not an upcoming/active live broadcast.',
        default: undefined,
      }),
    ),
    localized: t.Optional(VideoLocalizationSchema),
    publishedAt: t.Optional(
      t.Date({ description: 'The date and time when the video was uploaded.' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'A list of keyword tags associated with the video. Tags may contain spaces.',
      }),
    ),
    thumbnails: t.Optional(ThumbnailDetailsSchema),
    title: t.Optional(
      t.String({
        description: "The video's title. @mutable youtube.videos.insert youtube.videos.update",
      }),
    ),
  },
  {
    description:
      'Basic details about a video, including title, description, uploader, thumbnails and category.',
  },
)

export const VideoStatisticsSchema = t.Object(
  {
    commentCount: t.Optional(t.String({ description: 'The number of comments for the video.' })),
    dislikeCount: t.Optional(
      t.String({
        description:
          'The number of users who have indicated that they disliked the video by giving it a negative rating.',
      }),
    ),
    favoriteCount: t.Optional(
      t.String({
        description: 'The number of users who currently have the video marked as a favorite video.',
        deprecated: true,
      }),
    ),
    likeCount: t.Optional(
      t.String({
        description:
          'The number of users who have indicated that they liked the video by giving it a positive rating.',
      }),
    ),
    viewCount: t.Optional(
      t.String({ description: 'The number of times the video has been viewed.' }),
    ),
  },
  {
    description:
      'Statistics about the video, such as the number of times the video was viewed or liked.',
  },
)

export const VideoStatusSchema = t.Object(
  {
    embeddable: t.Optional(
      t.Boolean({
        description:
          'This value indicates if the video can be embedded on another website. @mutable youtube.videos.insert youtube.videos.update',
      }),
    ),
    failureReason: t.Optional(
      t.UnionEnum(
        ['conversion', 'invalidFile', 'emptyFile', 'tooSmall', 'codec', 'uploadAborted'],
        {
          description:
            'This value explains why a video failed to upload. This property is only present if the uploadStatus property indicates that the upload failed.',
          default: undefined,
        },
      ),
    ),
    license: t.Optional(
      t.UnionEnum(['youtube', 'creativeCommon'], {
        description: "The video's license. @mutable youtube.videos.insert youtube.videos.update",
        default: undefined,
      }),
    ),
    madeForKids: t.Optional(t.Boolean()),
    privacyStatus: t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private'], {
        description: "The video's privacy status.",
        default: undefined,
      }),
    ),
    publicStatsViewable: t.Optional(
      t.Boolean({
        description:
          'This value indicates if the extended video statistics on the watch page can be viewed by everyone. Note that the view count, likes, etc will still be visible if this is disabled. @mutable youtube.videos.insert youtube.videos.update',
      }),
    ),
    publishAt: t.Optional(
      t.Date({
        description:
          'The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..',
      }),
    ),
    rejectionReason: t.Optional(
      t.UnionEnum(
        [
          'copyright',
          'inappropriate',
          'duplicate',
          'termsOfUse',
          'uploaderAccountSuspended',
          'length',
          'claim',
          'uploaderAccountClosed',
          'trademark',
          'legal',
        ],
        {
          description:
            'This value explains why YouTube rejected an uploaded video. This property is only present if the uploadStatus property indicates that the upload was rejected.',
          default: undefined,
        },
      ),
    ),
    selfDeclaredMadeForKids: t.Optional(t.Boolean()),
    uploadStatus: t.Optional(
      t.UnionEnum(['uploaded', 'processed', 'failed', 'rejected', 'deleted'], {
        description: 'The status of the uploaded video.',
        default: undefined,
      }),
    ),
  },
  { description: 'Basic details about a video category, such as its localized title. Next Id: 18' },
)

export const VideoSuggestionsTagSuggestionSchema = t.Object(
  {
    categoryRestricts: t.Optional(
      t.Array(t.String(), {
        description:
          'A set of video categories for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.',
      }),
    ),
    tag: t.Optional(t.String({ description: 'The keyword tag suggested for the video.' })),
  },
  { description: "A single tag suggestion with it's relevance information." },
)

export const VideoSuggestionsSchema = t.Object(
  {
    editorSuggestions: t.Optional(
      t.Array(
        t.UnionEnum(['videoAutoLevels', 'videoStabilize', 'videoCrop', 'audioQuietAudioSwap'], {
          default: undefined,
        }),
        {
          description:
            'A list of video editing operations that might improve the video quality or playback experience of the uploaded video.',
        },
      ),
    ),
    processingErrors: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'audioFile',
            'imageFile',
            'projectFile',
            'notAVideoFile',
            'docFile',
            'archiveFile',
            'unsupportedSpatialAudioLayout',
          ],
          { default: undefined },
        ),
        {
          description:
            "A list of errors that will prevent YouTube from successfully processing the uploaded video video. These errors indicate that, regardless of the video's current processing status, eventually, that status will almost certainly be failed.",
        },
      ),
    ),
    processingHints: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'nonStreamableMov',
            'sendBestQualityVideo',
            'sphericalVideo',
            'spatialAudio',
            'vrVideo',
            'hdrVideo',
          ],
          { default: undefined },
        ),
        {
          description:
            "A list of suggestions that may improve YouTube's ability to process the video.",
        },
      ),
    ),
    processingWarnings: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'unknownContainer',
            'unknownVideoCodec',
            'unknownAudioCodec',
            'inconsistentResolution',
            'hasEditlist',
            'problematicVideoCodec',
            'problematicAudioCodec',
            'unsupportedVrStereoMode',
            'unsupportedSphericalProjectionType',
            'unsupportedHdrPixelFormat',
            'unsupportedHdrColorMetadata',
            'problematicHdrLookupTable',
          ],
          { default: undefined },
        ),
        {
          description:
            'A list of reasons why YouTube may have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube actually processes the uploaded video file. In addition, they identify issues that are unlikely to cause the video processing to fail but that might cause problems such as sync issues, video artifacts, or a missing audio track.',
        },
      ),
    ),
    tagSuggestions: t.Optional(
      t.Array(VideoSuggestionsTagSuggestionSchema, {
        description:
          "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
      }),
    ),
  },
  {
    description:
      'Specifies suggestions on how to improve video content, including encoding hints, tag suggestions, and editor suggestions.',
  },
)

export const VideoTopicDetailsSchema = t.Object(
  {
    relevantTopicIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Similar to topic_id, except that these topics are merely relevant to the video. These are topics that may be mentioned in, or appear in the video. You can retrieve information about each topic using Freebase Topic API.',
      }),
    ),
    topicCategories: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of Wikipedia URLs that provide a high-level description of the video's content.",
      }),
    ),
    topicIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of Freebase topic IDs that are centrally associated with the video. These are topics that are centrally featured in the video, and it can be said that the video is mainly about each of these. You can retrieve information about each topic using the < a href="http://wiki.freebase.com/wiki/Topic_API">Freebase Topic API.',
      }),
    ),
  },
  { description: 'Freebase topic information related to the video.' },
)

export const VideoSchema = t.Object(
  {
    ageGating: t.Optional(VideoAgeGatingSchema),
    contentDetails: t.Optional(VideoContentDetailsSchema),
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    fileDetails: t.Optional(VideoFileDetailsSchema),
    id: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the video.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
        default: 'youtube#video',
      }),
    ),
    liveStreamingDetails: t.Optional(VideoLiveStreamingDetailsSchema),
    localizations: t.Optional(
      t.Record(t.String(), VideoLocalizationSchema, {
        description:
          'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
      }),
    ),
    monetizationDetails: t.Optional(VideoMonetizationDetailsSchema),
    player: t.Optional(VideoPlayerSchema),
    processingDetails: t.Optional(VideoProcessingDetailsSchema),
    projectDetails: t.Optional(VideoProjectDetailsSchema),
    recordingDetails: t.Optional(VideoRecordingDetailsSchema),
    snippet: t.Optional(VideoSnippetSchema),
    statistics: t.Optional(VideoStatisticsSchema),
    status: t.Optional(VideoStatusSchema),
    suggestions: t.Optional(VideoSuggestionsSchema),
    topicDetails: t.Optional(VideoTopicDetailsSchema),
  },
  { description: 'A *video* resource represents a YouTube video.' },
)

export const VideoAbuseReportSchema = t.Object({
  comments: t.Optional(
    t.String({ description: 'Additional comments regarding the abuse report.' }),
  ),
  language: t.Optional(t.String({ description: 'The language that the content was viewed in.' })),
  reasonId: t.Optional(
    t.String({
      description:
        'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
    }),
  ),
  secondaryReasonId: t.Optional(
    t.String({
      description:
        'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
    }),
  ),
  videoId: t.Optional(
    t.String({ description: 'The ID that YouTube uses to uniquely identify the video.' }),
  ),
})

export const VideoAbuseReportSecondaryReasonSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of this abuse report secondary reason.' })),
  label: t.Optional(
    t.String({ description: 'The localized label for this abuse report secondary reason.' }),
  ),
})

export const VideoAbuseReportReasonSnippetSchema = t.Object(
  {
    label: t.Optional(
      t.String({ description: 'The localized label belonging to this abuse report reason.' }),
    ),
    secondaryReasons: t.Optional(
      t.Array(VideoAbuseReportSecondaryReasonSchema, {
        description:
          'The secondary reasons associated with this reason, if any are available. (There might be 0 or more.)',
      }),
    ),
  },
  { description: 'Basic details about a video category, such as its localized title.' },
)

export const VideoAbuseReportReasonSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(t.String({ description: 'The ID of this abuse report reason.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReason"`.',
        default: 'youtube#videoAbuseReportReason',
      }),
    ),
    snippet: t.Optional(VideoAbuseReportReasonSnippetSchema),
  },
  {
    description:
      'A `__videoAbuseReportReason__` resource identifies a reason that a video could be reported as abusive. Video abuse report reasons are used with `video.ReportAbuse`.',
  },
)

export const VideoAbuseReportReasonListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(VideoAbuseReportReasonSchema, {
      description: 'A list of valid abuse reasons that are used with `video.ReportAbuse`.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReasonListResponse"`.',
      default: 'youtube#videoAbuseReportReasonListResponse',
    }),
  ),
  visitorId: t.Optional(
    t.String({ description: 'The `visitorId` identifies the visitor.', deprecated: true }),
  ),
})

export const VideoCategorySnippetSchema = t.Object(
  {
    assignable: t.Optional(t.Boolean()),
    channelId: t.Optional(
      t.String({
        description: 'The YouTube channel that created the video category.',
        default: 'UCBR8-60-B28hp2BmDPdntcQ',
      }),
    ),
    title: t.Optional(t.String({ description: "The video category's title." })),
  },
  { description: 'Basic details about a video category, such as its localized title.' },
)

export const VideoCategorySchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
    id: t.Optional(
      t.String({
        description: 'The ID that YouTube uses to uniquely identify the video category.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategory".',
        default: 'youtube#videoCategory',
      }),
    ),
    snippet: t.Optional(VideoCategorySnippetSchema),
  },
  {
    description:
      'A *videoCategory* resource identifies a category that has been or could be associated with uploaded videos.',
  },
)

export const VideoCategoryListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(VideoCategorySchema, {
      description:
        'A list of video categories that can be associated with YouTube videos. In this map, the video category ID is the map key, and its value is the corresponding videoCategory resource.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategoryListResponse".',
      default: 'youtube#videoCategoryListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const VideoRatingSchema = t.Object(
  {
    rating: t.Optional(
      t.UnionEnum(['none', 'like', 'dislike'], {
        description: 'Rating of a video.',
        default: undefined,
      }),
    ),
    videoId: t.Optional(
      t.String({ description: 'The ID that YouTube uses to uniquely identify the video.' }),
    ),
  },
  { description: 'Basic details about rating of a video.' },
)

export const VideoGetRatingResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(
    t.Array(VideoRatingSchema, {
      description: 'A list of ratings that match the request criteria.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#videoGetRatingResponse".',
      default: 'youtube#videoGetRatingResponse',
    }),
  ),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})

export const VideoListResponseSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of this resource.' })),
  eventId: t.Optional(
    t.String({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    }),
  ),
  items: t.Optional(t.Array(VideoSchema)),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#videoListResponse".',
      default: 'youtube#videoListResponse',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: t.Optional(PageInfoSchema),
  prevPageToken: t.Optional(
    t.String({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: t.Optional(TokenPaginationSchema),
  visitorId: t.Optional(
    t.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
  ),
})
