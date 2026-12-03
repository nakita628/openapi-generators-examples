import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AbuseTypeSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  { ref: 'AbuseType' },
)

export type AbuseType = Static<typeof AbuseTypeSchema>

export const EntitySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    typeId: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Entity' },
)

export type Entity = Static<typeof EntitySchema>

export const RelatedEntitySchema = Type.Object(
  { entity: Type.Optional(EntitySchema) },
  { ref: 'RelatedEntity' },
)

export type RelatedEntity = Static<typeof RelatedEntitySchema>

export const AbuseReportSchema = Type.Object(
  {
    abuseTypes: Type.Optional(Type.Array(AbuseTypeSchema)),
    description: Type.Optional(Type.String()),
    relatedEntities: Type.Optional(Type.Array(RelatedEntitySchema)),
    subject: Type.Optional(EntitySchema),
  },
  { ref: 'AbuseReport' },
)

export type AbuseReport = Static<typeof AbuseReportSchema>

export const AccessPolicySchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Boolean({
        description:
          'The value of allowed indicates whether the access to the policy is allowed or denied by default.',
      }),
    ),
    exception: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of region codes that identify countries where the default policy do not apply.',
      }),
    ),
  },
  { ref: 'AccessPolicy', description: 'Rights management policy for YouTube resources.' },
)

export type AccessPolicy = Static<typeof AccessPolicySchema>

export const ResourceIdSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'The type of the API resource.' })),
    playlistId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.',
      }),
    ),
    videoId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.',
      }),
    ),
  },
  {
    ref: 'ResourceId',
    description: 'A resource id is a generic reference that points to another YouTube resource.',
  },
)

export type ResourceId = Static<typeof ResourceIdSchema>

export const ActivityContentDetailsBulletinSchema = Type.Object(
  { resourceId: Type.Optional(ResourceIdSchema) },
  { ref: 'ActivityContentDetailsBulletin', description: 'Details about a channel bulletin post.' },
)

export type ActivityContentDetailsBulletin = Static<typeof ActivityContentDetailsBulletinSchema>

export const ActivityContentDetailsChannelItemSchema = Type.Object(
  { resourceId: Type.Optional(ResourceIdSchema) },
  {
    ref: 'ActivityContentDetailsChannelItem',
    description: 'Details about a resource which was added to a channel.',
  },
)

export type ActivityContentDetailsChannelItem = Static<
  typeof ActivityContentDetailsChannelItemSchema
>

export const ActivityContentDetailsCommentSchema = Type.Object(
  { resourceId: Type.Optional(ResourceIdSchema) },
  {
    ref: 'ActivityContentDetailsComment',
    description: 'Information about a resource that received a comment.',
  },
)

export type ActivityContentDetailsComment = Static<typeof ActivityContentDetailsCommentSchema>

export const ActivityContentDetailsFavoriteSchema = Type.Object(
  { resourceId: Type.Optional(ResourceIdSchema) },
  {
    ref: 'ActivityContentDetailsFavorite',
    description: 'Information about a video that was marked as a favorite video.',
  },
)

export type ActivityContentDetailsFavorite = Static<typeof ActivityContentDetailsFavoriteSchema>

export const ActivityContentDetailsLikeSchema = Type.Object(
  { resourceId: Type.Optional(ResourceIdSchema) },
  {
    ref: 'ActivityContentDetailsLike',
    description: 'Information about a resource that received a positive (like) rating.',
  },
)

export type ActivityContentDetailsLike = Static<typeof ActivityContentDetailsLikeSchema>

export const ActivityContentDetailsPlaylistItemSchema = Type.Object(
  {
    playlistId: Type.Optional(
      Type.String({
        description: 'The value that YouTube uses to uniquely identify the playlist.',
      }),
    ),
    playlistItemId: Type.Optional(
      Type.String({ description: 'ID of the item within the playlist.' }),
    ),
    resourceId: Type.Optional(ResourceIdSchema),
  },
  {
    ref: 'ActivityContentDetailsPlaylistItem',
    description: 'Information about a new playlist item.',
  },
)

export type ActivityContentDetailsPlaylistItem = Static<
  typeof ActivityContentDetailsPlaylistItemSchema
>

export const ActivityContentDetailsPromotedItemSchema = Type.Object(
  {
    adTag: Type.Optional(
      Type.String({ description: 'The URL the client should fetch to request a promoted item.' }),
    ),
    clickTrackingUrl: Type.Optional(
      Type.String({
        description:
          'The URL the client should ping to indicate that the user clicked through on this promoted item.',
      }),
    ),
    creativeViewUrl: Type.Optional(
      Type.String({
        description:
          'The URL the client should ping to indicate that the user was shown this promoted item.',
      }),
    ),
    ctaType: Type.Optional(
      Type.Union([Type.Literal('ctaTypeUnspecified'), Type.Literal('visitAdvertiserSite')], {
        description:
          'The type of call-to-action, a message to the user indicating action that can be taken.',
      }),
    ),
    customCtaButtonText: Type.Optional(
      Type.String({
        description:
          'The custom call-to-action button text. If specified, it will override the default button text for the cta_type.',
      }),
    ),
    descriptionText: Type.Optional(
      Type.String({ description: 'The text description to accompany the promoted item.' }),
    ),
    destinationUrl: Type.Optional(
      Type.String({
        description:
          "The URL the client should direct the user to, if the user chooses to visit the advertiser's website.",
      }),
    ),
    forecastingUrl: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of forecasting URLs. The client should ping all of these URLs when a promoted item is not available, to indicate that a promoted item could have been shown.',
      }),
    ),
    impressionUrl: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of impression URLs. The client should ping all of these URLs to indicate that the user was shown this promoted item.',
      }),
    ),
    videoId: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the promoted video.',
      }),
    ),
  },
  {
    ref: 'ActivityContentDetailsPromotedItem',
    description: 'Details about a resource which is being promoted.',
  },
)

export type ActivityContentDetailsPromotedItem = Static<
  typeof ActivityContentDetailsPromotedItemSchema
>

export const ActivityContentDetailsRecommendationSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('reasonUnspecified'),
          Type.Literal('videoFavorited'),
          Type.Literal('videoLiked'),
          Type.Literal('videoWatched'),
        ],
        { description: 'The reason that the resource is recommended to the user.' },
      ),
    ),
    resourceId: Type.Optional(ResourceIdSchema),
    seedResourceId: Type.Optional(ResourceIdSchema),
  },
  {
    ref: 'ActivityContentDetailsRecommendation',
    description: 'Information that identifies the recommended resource.',
  },
)

export type ActivityContentDetailsRecommendation = Static<
  typeof ActivityContentDetailsRecommendationSchema
>

export const ActivityContentDetailsSocialSchema = Type.Object(
  {
    author: Type.Optional(Type.String({ description: 'The author of the social network post.' })),
    imageUrl: Type.Optional(Type.String({ description: "An image of the post's author." })),
    referenceUrl: Type.Optional(
      Type.String({ description: 'The URL of the social network post.' }),
    ),
    resourceId: Type.Optional(ResourceIdSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('unspecified'),
          Type.Literal('googlePlus'),
          Type.Literal('facebook'),
          Type.Literal('twitter'),
        ],
        { description: 'The name of the social network.' },
      ),
    ),
  },
  { ref: 'ActivityContentDetailsSocial', description: 'Details about a social network post.' },
)

export type ActivityContentDetailsSocial = Static<typeof ActivityContentDetailsSocialSchema>

export const ActivityContentDetailsSubscriptionSchema = Type.Object(
  { resourceId: Type.Optional(ResourceIdSchema) },
  {
    ref: 'ActivityContentDetailsSubscription',
    description: 'Information about a channel that a user subscribed to.',
  },
)

export type ActivityContentDetailsSubscription = Static<
  typeof ActivityContentDetailsSubscriptionSchema
>

export const ActivityContentDetailsUploadSchema = Type.Object(
  {
    videoId: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the uploaded video.',
      }),
    ),
  },
  { ref: 'ActivityContentDetailsUpload', description: 'Information about the uploaded video.' },
)

export type ActivityContentDetailsUpload = Static<typeof ActivityContentDetailsUploadSchema>

export const ActivityContentDetailsSchema = Type.Object(
  {
    bulletin: Type.Optional(ActivityContentDetailsBulletinSchema),
    channelItem: Type.Optional(ActivityContentDetailsChannelItemSchema),
    comment: Type.Optional(ActivityContentDetailsCommentSchema),
    favorite: Type.Optional(ActivityContentDetailsFavoriteSchema),
    like: Type.Optional(ActivityContentDetailsLikeSchema),
    playlistItem: Type.Optional(ActivityContentDetailsPlaylistItemSchema),
    promotedItem: Type.Optional(ActivityContentDetailsPromotedItemSchema),
    recommendation: Type.Optional(ActivityContentDetailsRecommendationSchema),
    social: Type.Optional(ActivityContentDetailsSocialSchema),
    subscription: Type.Optional(ActivityContentDetailsSubscriptionSchema),
    upload: Type.Optional(ActivityContentDetailsUploadSchema),
  },
  {
    ref: 'ActivityContentDetails',
    description:
      'Details about the content of an activity: the video that was shared, the channel that was subscribed to, etc.',
  },
)

export type ActivityContentDetails = Static<typeof ActivityContentDetailsSchema>

export const ThumbnailSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({ description: '(Optional) Height of the thumbnail image.' }),
    ),
    url: Type.Optional(Type.String({ description: "The thumbnail image's URL." })),
    width: Type.Optional(Type.Integer({ description: '(Optional) Width of the thumbnail image.' })),
  },
  { ref: 'Thumbnail', description: 'A thumbnail is an image representing a YouTube resource.' },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

export const ThumbnailDetailsSchema = Type.Object(
  {
    high: Type.Optional(ThumbnailSchema),
    maxres: Type.Optional(ThumbnailSchema),
    medium: Type.Optional(ThumbnailSchema),
    standard: Type.Optional(ThumbnailSchema),
  },
  {
    ref: 'ThumbnailDetails',
    description: 'Internal representation of thumbnails for a YouTube resource.',
  },
)

export type ThumbnailDetails = Static<typeof ThumbnailDetailsSchema>

export const ActivitySnippetSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel associated with the activity.',
      }),
    ),
    channelTitle: Type.Optional(
      Type.String({ description: 'Channel title for the channel responsible for this activity' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the resource primarily associated with the activity. @mutable youtube.activities.insert',
      }),
    ),
    groupId: Type.Optional(
      Type.String({
        description:
          "The group ID associated with the activity. A group ID identifies user events that are associated with the same user and resource. For example, if a user rates a video and marks the same video as a favorite, the entries for those events would have the same group ID in the user's activity feed. In your user interface, you can avoid repetition by grouping events with the same groupId value.",
      }),
    ),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the video was uploaded.',
      }),
    ),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(
      Type.String({
        description: 'The title of the resource primarily associated with the activity.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('typeUnspecified'),
          Type.Literal('upload'),
          Type.Literal('like'),
          Type.Literal('favorite'),
          Type.Literal('comment'),
          Type.Literal('subscription'),
          Type.Literal('playlistItem'),
          Type.Literal('recommendation'),
          Type.Literal('bulletin'),
          Type.Literal('social'),
          Type.Literal('channelItem'),
          Type.Literal('promotedItem'),
        ],
        { description: 'The type of activity that the resource describes.' },
      ),
    ),
  },
  {
    ref: 'ActivitySnippet',
    description:
      'Basic details about an activity, including title, description, thumbnails, activity type and group. Next ID: 12',
  },
)

export type ActivitySnippet = Static<typeof ActivitySnippetSchema>

export const ActivitySchema = Type.Object(
  {
    contentDetails: Type.Optional(ActivityContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource' })),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube uses to uniquely identify the activity.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#activity".',
        default: 'youtube#activity',
      }),
    ),
    snippet: Type.Optional(ActivitySnippetSchema),
  },
  {
    ref: 'Activity',
    description:
      'An *activity* resource contains information about an action that a particular channel, or user, has taken on YouTube.The actions reported in activity feeds include rating a video, sharing a video, marking a video as a favorite, commenting on a video, uploading a video, and so forth. Each activity resource identifies the type of action, the channel associated with the action, and the resource(s) associated with the action, such as the video that was rated or uploaded.',
  },
)

export type Activity = Static<typeof ActivitySchema>

export const PageInfoSchema = Type.Object(
  {
    resultsPerPage: Type.Optional(
      Type.Integer({ description: 'The number of results included in the API response.' }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'The total number of results in the result set.' }),
    ),
  },
  {
    ref: 'PageInfo',
    description:
      'Paging details for lists of resources, including total number of items available and number of resources returned in a single page.',
  },
)

export type PageInfo = Static<typeof PageInfoSchema>

export const TokenPaginationSchema = Type.Object(
  {},
  { ref: 'TokenPagination', description: 'Stub token pagination template to suppress results.' },
)

export type TokenPagination = Static<typeof TokenPaginationSchema>

export const ActivityListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(Type.Array(ActivitySchema)),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#activityListResponse".',
        default: 'youtube#activityListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'ActivityListResponse' },
)

export type ActivityListResponse = Static<typeof ActivityListResponseSchema>

export const CaptionSnippetSchema = Type.Object(
  {
    audioTrackType: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('primary'),
          Type.Literal('commentary'),
          Type.Literal('descriptive'),
        ],
        { description: 'The type of audio track associated with the caption track.' },
      ),
    ),
    failureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknownFormat'),
          Type.Literal('unsupportedFormat'),
          Type.Literal('processingFailed'),
        ],
        {
          description:
            "The reason that YouTube failed to process the caption track. This property is only present if the state property's value is failed.",
        },
      ),
    ),
    isAutoSynced: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether YouTube synchronized the caption track to the audio track in the video. The value will be true if a sync was explicitly requested when the caption track was uploaded. For example, when calling the captions.insert or captions.update methods, you can set the sync parameter to true to instruct YouTube to sync the uploaded track to the video. If the value is false, YouTube uses the time codes in the uploaded caption track to determine when to display captions.',
      }),
    ),
    isCC: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is false.',
      }),
    ),
    isDraft: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the caption track is a draft. If the value is true, then the track is not publicly visible. The default value is false. @mutable youtube.captions.insert youtube.captions.update',
      }),
    ),
    isEasyReader: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is false.',
      }),
    ),
    isLarge: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the caption track uses large text for the vision-impaired. The default value is false.',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The language of the caption track. The property value is a BCP-47 language tag.',
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the caption track was last updated.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the caption track. The name is intended to be visible to the user as an option during playback.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('serving'), Type.Literal('syncing'), Type.Literal('failed')], {
        description: "The caption track's status.",
      }),
    ),
    trackKind: Type.Optional(
      Type.Union([Type.Literal('standard'), Type.Literal('ASR'), Type.Literal('forced')], {
        description: "The caption track's type.",
      }),
    ),
    videoId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the video associated with the caption track. @mutable youtube.captions.insert',
      }),
    ),
  },
  {
    ref: 'CaptionSnippet',
    description: 'Basic details about a caption track, such as its language and name.',
  },
)

export type CaptionSnippet = Static<typeof CaptionSnippetSchema>

export const CaptionSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the caption track.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#caption".',
        default: 'youtube#caption',
      }),
    ),
    snippet: Type.Optional(CaptionSnippetSchema),
  },
  {
    ref: 'Caption',
    description:
      'A *caption* resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.',
  },
)

export type Caption = Static<typeof CaptionSchema>

export const CaptionListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(CaptionSchema, {
        description: 'A list of captions that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#captionListResponse".',
        default: 'youtube#captionListResponse',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'CaptionListResponse' },
)

export type CaptionListResponse = Static<typeof CaptionListResponseSchema>

export const IngestionInfoSchema = Type.Object(
  {
    backupIngestionAddress: Type.Optional(
      Type.String({
        description:
          'The backup ingestion URL that you should use to stream video to YouTube. You have the option of simultaneously streaming the content that you are sending to the ingestionAddress to this URL.',
      }),
    ),
    ingestionAddress: Type.Optional(
      Type.String({
        description:
          'The primary ingestion URL that you should use to stream video to YouTube. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or you may need to concatenate them in the following format: *STREAM_URL/STREAM_NAME* ',
      }),
    ),
    rtmpsBackupIngestionAddress: Type.Optional(
      Type.String({
        description:
          'This ingestion url may be used instead of backupIngestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
      }),
    ),
    rtmpsIngestionAddress: Type.Optional(
      Type.String({
        description:
          'This ingestion url may be used instead of ingestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
      }),
    ),
    streamName: Type.Optional(
      Type.String({ description: 'The stream name that YouTube assigns to the video stream.' }),
    ),
  },
  {
    ref: 'IngestionInfo',
    description: 'Describes information necessary for ingesting an RTMP, HTTP, or SRT stream.',
  },
)

export type IngestionInfo = Static<typeof IngestionInfoSchema>

export const CdnSettingsSchema = Type.Object(
  {
    format: Type.Optional(
      Type.String({
        description: 'The format of the video stream that you are sending to Youtube. ',
        deprecated: true,
      }),
    ),
    frameRate: Type.Optional(
      Type.Union([Type.Literal('30fps'), Type.Literal('60fps'), Type.Literal('variable')], {
        description: 'The frame rate of the inbound video data.',
      }),
    ),
    ingestionInfo: Type.Optional(IngestionInfoSchema),
    ingestionType: Type.Optional(
      Type.Union(
        [Type.Literal('rtmp'), Type.Literal('dash'), Type.Literal('webrtc'), Type.Literal('hls')],
        { description: ' The method or protocol used to transmit the video stream.' },
      ),
    ),
    resolution: Type.Optional(
      Type.Union(
        [
          Type.Literal('240p'),
          Type.Literal('360p'),
          Type.Literal('480p'),
          Type.Literal('720p'),
          Type.Literal('1080p'),
          Type.Literal('1440p'),
          Type.Literal('2160p'),
          Type.Literal('variable'),
        ],
        { description: 'The resolution of the inbound video data.' },
      ),
    ),
  },
  { ref: 'CdnSettings', description: 'Brief description of the live stream cdn settings.' },
)

export type CdnSettings = Static<typeof CdnSettingsSchema>

export const ChannelAuditDetailsSchema = Type.Object(
  {
    communityGuidelinesGoodStanding: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the channel respects the community guidelines.',
      }),
    ),
    contentIdClaimsGoodStanding: Type.Optional(
      Type.Boolean({ description: 'Whether or not the channel has any unresolved claims.' }),
    ),
    copyrightStrikesGoodStanding: Type.Optional(
      Type.Boolean({ description: 'Whether or not the channel has any copyright strikes.' }),
    ),
  },
  {
    ref: 'ChannelAuditDetails',
    description:
      'The auditDetails object encapsulates channel data that is relevant for YouTube Partners during the audit process.',
  },
)

export type ChannelAuditDetails = Static<typeof ChannelAuditDetailsSchema>

export const ChannelSettingsSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'The country of the channel.' })),
    defaultLanguage: Type.Optional(Type.String()),
    defaultTab: Type.Optional(
      Type.String({
        description: 'Which content tab users should see when viewing the channel.',
        deprecated: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Specifies the channel description.' })),
    featuredChannelsTitle: Type.Optional(
      Type.String({ description: 'Title for the featured channels tab.', deprecated: true }),
    ),
    featuredChannelsUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of featured channels.',
        deprecated: true,
      }),
    ),
    keywords: Type.Optional(
      Type.String({ description: 'Lists keywords associated with the channel, comma-separated.' }),
    ),
    moderateComments: Type.Optional(
      Type.Boolean({
        description:
          'Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.',
      }),
    ),
    profileColor: Type.Optional(
      Type.String({
        description: 'A prominent color that can be rendered on this channel page.',
        deprecated: true,
      }),
    ),
    showBrowseView: Type.Optional(
      Type.Boolean({
        description: 'Whether the tab to browse the videos should be displayed.',
        deprecated: true,
      }),
    ),
    showRelatedChannels: Type.Optional(
      Type.Boolean({
        description: 'Whether related channels should be proposed.',
        deprecated: true,
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Specifies the channel title.' })),
    trackingAnalyticsAccountId: Type.Optional(
      Type.String({
        description:
          'The ID for a Google Analytics account to track and measure traffic to the channels.',
      }),
    ),
    unsubscribedTrailer: Type.Optional(
      Type.String({
        description: 'The trailer of the channel, for users that are not subscribers.',
      }),
    ),
  },
  { ref: 'ChannelSettings', description: 'Branding properties for the channel view.' },
)

export type ChannelSettings = Static<typeof ChannelSettingsSchema>

export const PropertyValueSchema = Type.Object(
  {
    property: Type.Optional(Type.String({ description: 'A property.' })),
    value: Type.Optional(Type.String({ description: "The property's value." })),
  },
  { ref: 'PropertyValue', description: 'A pair Property / Value.' },
)

export type PropertyValue = Static<typeof PropertyValueSchema>

export const LanguageTagSchema = Type.Object(
  { value: Type.Optional(Type.String()) },
  { ref: 'LanguageTag' },
)

export type LanguageTag = Static<typeof LanguageTagSchema>

export const LocalizedStringSchema = Type.Object(
  { language: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'LocalizedString' },
)

export type LocalizedString = Static<typeof LocalizedStringSchema>

export const LocalizedPropertySchema = Type.Object(
  {
    defaultLanguage: Type.Optional(LanguageTagSchema),
    localized: Type.Optional(Type.Array(LocalizedStringSchema)),
  },
  { ref: 'LocalizedProperty' },
)

export type LocalizedProperty = Static<typeof LocalizedPropertySchema>

export const ImageSettingsSchema = Type.Object(
  {
    backgroundImageUrl: Type.Optional(LocalizedPropertySchema),
    bannerExternalUrl: Type.Optional(
      Type.String({
        description:
          'This is generated when a ChannelBanner.Insert request has succeeded for the given channel.',
      }),
    ),
    bannerImageUrl: Type.Optional(
      Type.String({ description: 'Banner image. Desktop size (1060x175).', deprecated: true }),
    ),
    bannerMobileExtraHdImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. Mobile size high resolution (1440x395).',
        deprecated: true,
      }),
    ),
    bannerMobileHdImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. Mobile size high resolution (1280x360).',
        deprecated: true,
      }),
    ),
    bannerMobileImageUrl: Type.Optional(
      Type.String({ description: 'Banner image. Mobile size (640x175).', deprecated: true }),
    ),
    bannerMobileLowImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. Mobile size low resolution (320x88).',
        deprecated: true,
      }),
    ),
    bannerMobileMediumHdImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. Mobile size medium/high resolution (960x263).',
        deprecated: true,
      }),
    ),
    bannerTabletExtraHdImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. Tablet size extra high resolution (2560x424).',
        deprecated: true,
      }),
    ),
    bannerTabletHdImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. Tablet size high resolution (2276x377).',
        deprecated: true,
      }),
    ),
    bannerTabletImageUrl: Type.Optional(
      Type.String({ description: 'Banner image. Tablet size (1707x283).', deprecated: true }),
    ),
    bannerTabletLowImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. Tablet size low resolution (1138x188).',
        deprecated: true,
      }),
    ),
    bannerTvHighImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. TV size high resolution (1920x1080).',
        deprecated: true,
      }),
    ),
    bannerTvImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. TV size extra high resolution (2120x1192).',
        deprecated: true,
      }),
    ),
    bannerTvLowImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. TV size low resolution (854x480).',
        deprecated: true,
      }),
    ),
    bannerTvMediumImageUrl: Type.Optional(
      Type.String({
        description: 'Banner image. TV size medium resolution (1280x720).',
        deprecated: true,
      }),
    ),
    largeBrandedBannerImageImapScript: Type.Optional(LocalizedPropertySchema),
    largeBrandedBannerImageUrl: Type.Optional(LocalizedPropertySchema),
    smallBrandedBannerImageImapScript: Type.Optional(LocalizedPropertySchema),
    smallBrandedBannerImageUrl: Type.Optional(LocalizedPropertySchema),
    trackingImageUrl: Type.Optional(
      Type.String({
        description:
          'The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.',
        deprecated: true,
      }),
    ),
    watchIconImageUrl: Type.Optional(Type.String({ deprecated: true })),
  },
  {
    ref: 'ImageSettings',
    description: 'Branding properties for images associated with the channel.',
  },
)

export type ImageSettings = Static<typeof ImageSettingsSchema>

export const WatchSettingsSchema = Type.Object(
  {
    backgroundColor: Type.Optional(
      Type.String({ description: "The text color for the video watch page's branded area." }),
    ),
    featuredPlaylistId: Type.Optional(
      Type.String({
        description:
          'An ID that uniquely identifies a playlist that displays next to the video player.',
      }),
    ),
    textColor: Type.Optional(
      Type.String({ description: "The background color for the video watch page's branded area." }),
    ),
  },
  { ref: 'WatchSettings', description: 'Branding properties for the watch. All deprecated.' },
)

export type WatchSettings = Static<typeof WatchSettingsSchema>

export const ChannelBrandingSettingsSchema = Type.Object(
  {
    channel: Type.Optional(ChannelSettingsSchema),
    hints: Type.Optional(
      Type.Array(PropertyValueSchema, {
        description: 'Additional experimental branding properties.',
        deprecated: true,
      }),
    ),
    image: Type.Optional(ImageSettingsSchema),
    watch: Type.Optional(WatchSettingsSchema),
  },
  { ref: 'ChannelBrandingSettings', description: 'Branding properties of a YouTube channel.' },
)

export type ChannelBrandingSettings = Static<typeof ChannelBrandingSettingsSchema>

export const ChannelContentDetailsSchema = Type.Object(
  {
    relatedPlaylists: Type.Optional(
      Type.Object({
        favorites: Type.Optional(
          Type.String({
            description:
              'The ID of the playlist that contains the channel"s favorite videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          }),
        ),
        likes: Type.Optional(
          Type.String({
            description:
              'The ID of the playlist that contains the channel"s liked videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
          }),
        ),
        uploads: Type.Optional(
          Type.String({
            description:
              'The ID of the playlist that contains the channel"s uploaded videos. Use the videos.insert method to upload new videos and the videos.delete method to delete previously uploaded videos.',
          }),
        ),
        watchHistory: Type.Optional(
          Type.String({
            description:
              'The ID of the playlist that contains the channel"s watch history. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          }),
        ),
        watchLater: Type.Optional(
          Type.String({
            description:
              'The ID of the playlist that contains the channel"s watch later playlist. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          }),
        ),
      }),
    ),
  },
  { ref: 'ChannelContentDetails', description: 'Details about the content of a channel.' },
)

export type ChannelContentDetails = Static<typeof ChannelContentDetailsSchema>

export const ChannelContentOwnerDetailsSchema = Type.Object(
  {
    contentOwner: Type.Optional(
      Type.String({ description: 'The ID of the content owner linked to the channel.' }),
    ),
    timeLinked: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the channel was linked to the content owner.',
      }),
    ),
  },
  {
    ref: 'ChannelContentOwnerDetails',
    description:
      'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
  },
)

export type ChannelContentOwnerDetails = Static<typeof ChannelContentOwnerDetailsSchema>

export const ChannelConversionPingSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Union([Type.Literal('subscribe'), Type.Literal('unsubscribe'), Type.Literal('cview')], {
        description: 'Defines the context of the ping.',
      }),
    ),
    conversionUrl: Type.Optional(
      Type.String({
        description:
          "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
      }),
    ),
  },
  {
    ref: 'ChannelConversionPing',
    description:
      'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
  },
)

export type ChannelConversionPing = Static<typeof ChannelConversionPingSchema>

export const ChannelConversionPingsSchema = Type.Object(
  {
    pings: Type.Optional(
      Type.Array(ChannelConversionPingSchema, {
        description:
          'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
      }),
    ),
  },
  {
    ref: 'ChannelConversionPings',
    description:
      'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
  },
)

export type ChannelConversionPings = Static<typeof ChannelConversionPingsSchema>

export const ChannelLocalizationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: "The localized strings for channel's description." }),
    ),
    title: Type.Optional(
      Type.String({ description: "The localized strings for channel's title." }),
    ),
  },
  { ref: 'ChannelLocalization', description: 'Channel localization setting' },
)

export type ChannelLocalization = Static<typeof ChannelLocalizationSchema>

export const ChannelSnippetSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'The country of the channel.' })),
    customUrl: Type.Optional(Type.String({ description: 'The custom url of the channel.' })),
    defaultLanguage: Type.Optional(
      Type.String({ description: "The language of the channel's default title and description." }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the channel.' })),
    localized: Type.Optional(ChannelLocalizationSchema),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the channel was created.',
      }),
    ),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(Type.String({ description: "The channel's title." })),
  },
  {
    ref: 'ChannelSnippet',
    description: 'Basic details about a channel, including title, description and thumbnails.',
  },
)

export type ChannelSnippet = Static<typeof ChannelSnippetSchema>

export const ChannelStatisticsSchema = Type.Object(
  {
    commentCount: Type.Optional(
      Type.String({ description: 'The number of comments for the channel.' }),
    ),
    hiddenSubscriberCount: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the number of subscribers is shown for this user.',
      }),
    ),
    subscriberCount: Type.Optional(
      Type.String({ description: 'The number of subscribers that the channel has.' }),
    ),
    videoCount: Type.Optional(
      Type.String({ description: 'The number of videos uploaded to the channel.' }),
    ),
    viewCount: Type.Optional(
      Type.String({ description: 'The number of times the channel has been viewed.' }),
    ),
  },
  {
    ref: 'ChannelStatistics',
    description:
      'Statistics about a channel: number of subscribers, number of videos in the channel, etc.',
  },
)

export type ChannelStatistics = Static<typeof ChannelStatisticsSchema>

export const ChannelStatusSchema = Type.Object(
  {
    isLinked: Type.Optional(
      Type.Boolean({
        description:
          "If true, then the user is linked to either a YouTube username or G+ account. Otherwise, the user doesn't have a public YouTube identity.",
      }),
    ),
    longUploadsStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('longUploadsUnspecified'),
          Type.Literal('allowed'),
          Type.Literal('eligible'),
          Type.Literal('disallowed'),
        ],
        {
          description:
            'The long uploads status of this channel. See https://support.google.com/youtube/answer/71673 for more information.',
        },
      ),
    ),
    madeForKids: Type.Optional(Type.Boolean()),
    privacyStatus: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')], {
        description: 'Privacy status of the channel.',
      }),
    ),
    selfDeclaredMadeForKids: Type.Optional(Type.Boolean()),
  },
  { ref: 'ChannelStatus', description: 'JSON template for the status part of a channel.' },
)

export type ChannelStatus = Static<typeof ChannelStatusSchema>

export const ChannelTopicDetailsSchema = Type.Object(
  {
    topicCategories: Type.Optional(
      Type.Array(Type.String(), {
        description: "A list of Wikipedia URLs that describe the channel's content.",
      }),
    ),
    topicIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of Freebase topic IDs associated with the channel. You can retrieve information about each topic using the Freebase Topic API.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'ChannelTopicDetails', description: 'Freebase topic information related to the channel.' },
)

export type ChannelTopicDetails = Static<typeof ChannelTopicDetailsSchema>

export const ChannelSchema = Type.Object(
  {
    auditDetails: Type.Optional(ChannelAuditDetailsSchema),
    brandingSettings: Type.Optional(ChannelBrandingSettingsSchema),
    contentDetails: Type.Optional(ChannelContentDetailsSchema),
    contentOwnerDetails: Type.Optional(ChannelContentOwnerDetailsSchema),
    conversionPings: Type.Optional(ChannelConversionPingsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube uses to uniquely identify the channel.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
        default: 'youtube#channel',
      }),
    ),
    localizations: Type.Optional(
      Type.Record(Type.String(), ChannelLocalizationSchema, {
        description: 'Localizations for different languages',
      }),
    ),
    snippet: Type.Optional(ChannelSnippetSchema),
    statistics: Type.Optional(ChannelStatisticsSchema),
    status: Type.Optional(ChannelStatusSchema),
    topicDetails: Type.Optional(ChannelTopicDetailsSchema),
  },
  {
    ref: 'Channel',
    description: 'A *channel* resource contains information about a YouTube channel.',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelBannerResourceSchema = Type.Object(
  {
    etag: Type.Optional(Type.String()),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelBannerResource".',
        default: 'youtube#channelBannerResource',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL of this banner image.' })),
  },
  {
    ref: 'ChannelBannerResource',
    description: 'A channel banner returned as the response to a channel_banner.insert call.',
  },
)

export type ChannelBannerResource = Static<typeof ChannelBannerResourceSchema>

export const ChannelListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(Type.Array(ChannelSchema)),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelListResponse".',
        default: 'youtube#channelListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'ChannelListResponse' },
)

export type ChannelListResponse = Static<typeof ChannelListResponseSchema>

export const ChannelProfileDetailsSchema = Type.Object(
  {
    channelId: Type.Optional(Type.String({ description: 'The YouTube channel ID.' })),
    channelUrl: Type.Optional(Type.String({ description: "The channel's URL." })),
    displayName: Type.Optional(Type.String({ description: "The channel's display name." })),
    profileImageUrl: Type.Optional(Type.String({ description: "The channels's avatar URL." })),
  },
  { ref: 'ChannelProfileDetails' },
)

export type ChannelProfileDetails = Static<typeof ChannelProfileDetailsSchema>

export const ChannelSectionContentDetailsSchema = Type.Object(
  {
    channels: Type.Optional(
      Type.Array(Type.String(), { description: 'The channel ids for type multiple_channels.' }),
    ),
    playlists: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The playlist ids for type single_playlist and multiple_playlists. For singlePlaylist, only one playlistId is allowed.',
      }),
    ),
  },
  {
    ref: 'ChannelSectionContentDetails',
    description: 'Details about a channelsection, including playlists and channels.',
  },
)

export type ChannelSectionContentDetails = Static<typeof ChannelSectionContentDetailsSchema>

export const ChannelSectionLocalizationSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description: "The localized strings for channel section's title.",
        deprecated: true,
      }),
    ),
  },
  { ref: 'ChannelSectionLocalization', description: 'ChannelSection localization setting' },
)

export type ChannelSectionLocalization = Static<typeof ChannelSectionLocalizationSchema>

export const ChannelSectionSnippetSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that published the channel section.',
      }),
    ),
    defaultLanguage: Type.Optional(
      Type.String({
        description: "The language of the channel section's default title and description.",
        deprecated: true,
      }),
    ),
    localized: Type.Optional(ChannelSectionLocalizationSchema),
    position: Type.Optional(
      Type.Integer({ description: 'The position of the channel section in the channel.' }),
    ),
    style: Type.Optional(
      Type.Union(
        [
          Type.Literal('channelsectionStyleUnspecified'),
          Type.Literal('horizontalRow'),
          Type.Literal('verticalList'),
        ],
        { description: 'The style of the channel section.', deprecated: true },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description: "The channel section's title for multiple_playlists and multiple_channels.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('channelsectionTypeUndefined'),
          Type.Literal('singlePlaylist'),
          Type.Literal('multiplePlaylists'),
          Type.Literal('popularUploads'),
          Type.Literal('recentUploads'),
          Type.Literal('likes'),
          Type.Literal('allPlaylists'),
          Type.Literal('likedPlaylists'),
          Type.Literal('recentPosts'),
          Type.Literal('recentActivity'),
          Type.Literal('liveEvents'),
          Type.Literal('upcomingEvents'),
          Type.Literal('completedEvents'),
          Type.Literal('multipleChannels'),
          Type.Literal('postedVideos'),
          Type.Literal('postedPlaylists'),
          Type.Literal('subscriptions'),
        ],
        { description: 'The type of the channel section.' },
      ),
    ),
  },
  {
    ref: 'ChannelSectionSnippet',
    description: 'Basic details about a channel section, including title, style and position.',
  },
)

export type ChannelSectionSnippet = Static<typeof ChannelSectionSnippetSchema>

export const ChannelSectionTargetingSchema = Type.Object(
  {
    countries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The country the channel section is targeting.',
        deprecated: true,
      }),
    ),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The language the channel section is targeting.',
        deprecated: true,
      }),
    ),
    regions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The region the channel section is targeting.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'ChannelSectionTargeting', description: 'ChannelSection targeting setting.' },
)

export type ChannelSectionTargeting = Static<typeof ChannelSectionTargetingSchema>

export const ChannelSectionSchema = Type.Object(
  {
    contentDetails: Type.Optional(ChannelSectionContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the channel section.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
        default: 'youtube#channelSection',
      }),
    ),
    localizations: Type.Optional(
      Type.Record(Type.String(), ChannelSectionLocalizationSchema, {
        description: 'Localizations for different languages',
        deprecated: true,
      }),
    ),
    snippet: Type.Optional(ChannelSectionSnippetSchema),
    targeting: Type.Optional(ChannelSectionTargetingSchema),
  },
  { ref: 'ChannelSection' },
)

export type ChannelSection = Static<typeof ChannelSectionSchema>

export const ChannelSectionListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(ChannelSectionSchema, {
        description: 'A list of ChannelSections that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSectionListResponse".',
        default: 'youtube#channelSectionListResponse',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'ChannelSectionListResponse' },
)

export type ChannelSectionListResponse = Static<typeof ChannelSectionListResponseSchema>

export const ChannelToStoreLinkDetailsBillingDetailsSchema = Type.Object(
  {
    billingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('billingStatusUnspecified'),
          Type.Literal('billingStatusPending'),
          Type.Literal('billingStatusActive'),
          Type.Literal('billingStatusInactive'),
        ],
        { description: 'The current billing profile status.' },
      ),
    ),
  },
  {
    ref: 'ChannelToStoreLinkDetailsBillingDetails',
    description: 'Information specific to billing.',
  },
)

export type ChannelToStoreLinkDetailsBillingDetails = Static<
  typeof ChannelToStoreLinkDetailsBillingDetailsSchema
>

export const ChannelToStoreLinkDetailsSchema = Type.Object(
  {
    billingDetails: Type.Optional(ChannelToStoreLinkDetailsBillingDetailsSchema),
    merchantId: Type.Optional(
      Type.String({ description: 'Google Merchant Center id of the store.' }),
    ),
    storeName: Type.Optional(Type.String({ description: 'Name of the store.' })),
    storeUrl: Type.Optional(Type.String({ description: 'Landing page of the store.' })),
  },
  {
    ref: 'ChannelToStoreLinkDetails',
    description:
      'Information specific to a store on a merchandising platform linked to a YouTube channel.',
  },
)

export type ChannelToStoreLinkDetails = Static<typeof ChannelToStoreLinkDetailsSchema>

export const CommentSnippetAuthorChannelIdSchema = Type.Object(
  { value: Type.Optional(Type.String()) },
  {
    ref: 'CommentSnippetAuthorChannelId',
    description: "The id of the author's YouTube channel, if any.",
  },
)

export type CommentSnippetAuthorChannelId = Static<typeof CommentSnippetAuthorChannelIdSchema>

export const CommentSnippetSchema = Type.Object(
  {
    authorChannelId: Type.Optional(CommentSnippetAuthorChannelIdSchema),
    authorChannelUrl: Type.Optional(
      Type.String({ description: "Link to the author's YouTube channel, if any." }),
    ),
    authorDisplayName: Type.Optional(
      Type.String({ description: 'The name of the user who posted the comment.' }),
    ),
    authorProfileImageUrl: Type.Optional(
      Type.String({ description: 'The URL for the avatar of the user who posted the comment.' }),
    ),
    canRate: Type.Optional(
      Type.Boolean({ description: 'Whether the current viewer can rate this comment.' }),
    ),
    channelId: Type.Optional(
      Type.String({
        description:
          "The id of the corresponding YouTube channel. In case of a channel comment this is the channel the comment refers to. In case of a video comment it's the video's channel.",
      }),
    ),
    likeCount: Type.Optional(
      Type.Integer({ description: 'The total number of likes this comment has received.' }),
    ),
    moderationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('published'),
          Type.Literal('heldForReview'),
          Type.Literal('likelySpam'),
          Type.Literal('rejected'),
        ],
        {
          description:
            "The comment's moderation status. Will not be set if the comments were requested through the id filter.",
        },
      ),
    ),
    parentId: Type.Optional(
      Type.String({ description: 'The unique id of the parent comment, only set for replies.' }),
    ),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the comment was originally published.',
      }),
    ),
    textDisplay: Type.Optional(
      Type.String({
        description:
          "The comment's text. The format is either plain text or HTML dependent on what has been requested. Even the plain text representation may differ from the text originally posted in that it may replace video links with video titles etc.",
      }),
    ),
    textOriginal: Type.Optional(
      Type.String({
        description:
          "The comment's original raw text as initially posted or last updated. The original text will only be returned if it is accessible to the viewer, which is only guaranteed if the viewer is the comment's author.",
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the comment was last updated.',
      }),
    ),
    videoId: Type.Optional(
      Type.String({ description: 'The ID of the video the comment refers to, if any.' }),
    ),
    viewerRating: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('like'), Type.Literal('dislike')], {
        description:
          'The rating the viewer has given to this comment. For the time being this will never return RATE_TYPE_DISLIKE and instead return RATE_TYPE_NONE. This may change in the future.',
      }),
    ),
  },
  {
    ref: 'CommentSnippet',
    description: 'Basic details about a comment, such as its author and text.',
  },
)

export type CommentSnippet = Static<typeof CommentSnippetSchema>

export const CommentSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube uses to uniquely identify the comment.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
        default: 'youtube#comment',
      }),
    ),
    snippet: Type.Optional(CommentSnippetSchema),
  },
  { ref: 'Comment', description: 'A *comment* represents a single YouTube comment.' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(CommentSchema, {
        description: 'A list of comments that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentListResponse".',
        default: 'youtube#commentListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'CommentListResponse' },
)

export type CommentListResponse = Static<typeof CommentListResponseSchema>

export const CommentThreadRepliesSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.Array(CommentSchema, {
        description:
          'A limited number of replies. Unless the number of replies returned equals total_reply_count in the snippet the returned replies are only a subset of the total number of replies.',
      }),
    ),
  },
  {
    ref: 'CommentThreadReplies',
    description: 'Comments written in (direct or indirect) reply to the top level comment.',
  },
)

export type CommentThreadReplies = Static<typeof CommentThreadRepliesSchema>

export const CommentThreadSnippetSchema = Type.Object(
  {
    canReply: Type.Optional(
      Type.Boolean({
        description:
          'Whether the current viewer of the thread can reply to it. This is viewer specific - other viewers may see a different value for this field.',
      }),
    ),
    channelId: Type.Optional(
      Type.String({
        description:
          "The YouTube channel the comments in the thread refer to or the channel with the video the comments refer to. If video_id isn't set the comments refer to the channel itself.",
      }),
    ),
    isPublic: Type.Optional(
      Type.Boolean({
        description:
          'Whether the thread (and therefore all its comments) is visible to all YouTube users.',
      }),
    ),
    topLevelComment: Type.Optional(CommentSchema),
    totalReplyCount: Type.Optional(
      Type.Integer({
        description: 'The total number of replies (not including the top level comment).',
      }),
    ),
    videoId: Type.Optional(
      Type.String({
        description:
          'The ID of the video the comments refer to, if any. No video_id implies a channel discussion comment.',
      }),
    ),
  },
  { ref: 'CommentThreadSnippet', description: 'Basic details about a comment thread.' },
)

export type CommentThreadSnippet = Static<typeof CommentThreadSnippetSchema>

export const CommentThreadSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the comment thread.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
        default: 'youtube#commentThread',
      }),
    ),
    replies: Type.Optional(CommentThreadRepliesSchema),
    snippet: Type.Optional(CommentThreadSnippetSchema),
  },
  {
    ref: 'CommentThread',
    description:
      'A *comment thread* represents information that applies to a top level comment and all its replies. It can also include the top level comment itself and some of the replies.',
  },
)

export type CommentThread = Static<typeof CommentThreadSchema>

export const CommentThreadListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(CommentThreadSchema, {
        description: 'A list of comment threads that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThreadListResponse".',
        default: 'youtube#commentThreadListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'CommentThreadListResponse' },
)

export type CommentThreadListResponse = Static<typeof CommentThreadListResponseSchema>

export const ContentRatingSchema = Type.Object(
  {
    acbRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('acbUnspecified'),
          Type.Literal('acbE'),
          Type.Literal('acbP'),
          Type.Literal('acbC'),
          Type.Literal('acbG'),
          Type.Literal('acbPg'),
          Type.Literal('acbM'),
          Type.Literal('acbMa15plus'),
          Type.Literal('acbR18plus'),
          Type.Literal('acbUnrated'),
        ],
        {
          description:
            "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
        },
      ),
    ),
    agcomRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('agcomUnspecified'),
          Type.Literal('agcomT'),
          Type.Literal('agcomVm14'),
          Type.Literal('agcomVm18'),
          Type.Literal('agcomUnrated'),
        ],
        {
          description:
            "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
        },
      ),
    ),
    anatelRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('anatelUnspecified'),
          Type.Literal('anatelF'),
          Type.Literal('anatelI'),
          Type.Literal('anatelI7'),
          Type.Literal('anatelI10'),
          Type.Literal('anatelI12'),
          Type.Literal('anatelR'),
          Type.Literal('anatelA'),
          Type.Literal('anatelUnrated'),
        ],
        {
          description:
            "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
        },
      ),
    ),
    bbfcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('bbfcUnspecified'),
          Type.Literal('bbfcU'),
          Type.Literal('bbfcPg'),
          Type.Literal('bbfc12a'),
          Type.Literal('bbfc12'),
          Type.Literal('bbfc15'),
          Type.Literal('bbfc18'),
          Type.Literal('bbfcR18'),
          Type.Literal('bbfcUnrated'),
        ],
        { description: "The video's British Board of Film Classification (BBFC) rating." },
      ),
    ),
    bfvcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('bfvcUnspecified'),
          Type.Literal('bfvcG'),
          Type.Literal('bfvcE'),
          Type.Literal('bfvc13'),
          Type.Literal('bfvc15'),
          Type.Literal('bfvc18'),
          Type.Literal('bfvc20'),
          Type.Literal('bfvcB'),
          Type.Literal('bfvcUnrated'),
        ],
        { description: "The video's rating from Thailand's Board of Film and Video Censors." },
      ),
    ),
    bmukkRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('bmukkUnspecified'),
          Type.Literal('bmukkAa'),
          Type.Literal('bmukk6'),
          Type.Literal('bmukk8'),
          Type.Literal('bmukk10'),
          Type.Literal('bmukk12'),
          Type.Literal('bmukk14'),
          Type.Literal('bmukk16'),
          Type.Literal('bmukkUnrated'),
        ],
        {
          description:
            "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
        },
      ),
    ),
    catvRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('catvUnspecified'),
          Type.Literal('catvC'),
          Type.Literal('catvC8'),
          Type.Literal('catvG'),
          Type.Literal('catvPg'),
          Type.Literal('catv14plus'),
          Type.Literal('catv18plus'),
          Type.Literal('catvUnrated'),
          Type.Literal('catvE'),
        ],
        {
          description:
            "Rating system for Canadian TV - Canadian TV Classification System The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
        },
      ),
    ),
    catvfrRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('catvfrUnspecified'),
          Type.Literal('catvfrG'),
          Type.Literal('catvfr8plus'),
          Type.Literal('catvfr13plus'),
          Type.Literal('catvfr16plus'),
          Type.Literal('catvfr18plus'),
          Type.Literal('catvfrUnrated'),
          Type.Literal('catvfrE'),
        ],
        {
          description:
            "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
        },
      ),
    ),
    cbfcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('cbfcUnspecified'),
          Type.Literal('cbfcU'),
          Type.Literal('cbfcUA'),
          Type.Literal('cbfcUA7plus'),
          Type.Literal('cbfcUA13plus'),
          Type.Literal('cbfcUA16plus'),
          Type.Literal('cbfcA'),
          Type.Literal('cbfcS'),
          Type.Literal('cbfcUnrated'),
        ],
        { description: "The video's Central Board of Film Certification (CBFC - India) rating." },
      ),
    ),
    cccRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('cccUnspecified'),
          Type.Literal('cccTe'),
          Type.Literal('ccc6'),
          Type.Literal('ccc14'),
          Type.Literal('ccc18'),
          Type.Literal('ccc18v'),
          Type.Literal('ccc18s'),
          Type.Literal('cccUnrated'),
        ],
        { description: "The video's Consejo de Calificación Cinematográfica (Chile) rating." },
      ),
    ),
    cceRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('cceUnspecified'),
          Type.Literal('cceM4'),
          Type.Literal('cceM6'),
          Type.Literal('cceM12'),
          Type.Literal('cceM16'),
          Type.Literal('cceM18'),
          Type.Literal('cceUnrated'),
          Type.Literal('cceM14'),
        ],
        {
          description:
            "The video's rating from Portugal's Comissão de Classificação de Espect´culos.",
        },
      ),
    ),
    chfilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('chfilmUnspecified'),
          Type.Literal('chfilm0'),
          Type.Literal('chfilm6'),
          Type.Literal('chfilm12'),
          Type.Literal('chfilm16'),
          Type.Literal('chfilm18'),
          Type.Literal('chfilmUnrated'),
        ],
        { description: "The video's rating in Switzerland." },
      ),
    ),
    chvrsRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('chvrsUnspecified'),
          Type.Literal('chvrsG'),
          Type.Literal('chvrsPg'),
          Type.Literal('chvrs14a'),
          Type.Literal('chvrs18a'),
          Type.Literal('chvrsR'),
          Type.Literal('chvrsE'),
          Type.Literal('chvrsUnrated'),
        ],
        { description: "The video's Canadian Home Video Rating System (CHVRS) rating." },
      ),
    ),
    cicfRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('cicfUnspecified'),
          Type.Literal('cicfE'),
          Type.Literal('cicfKtEa'),
          Type.Literal('cicfKntEna'),
          Type.Literal('cicfUnrated'),
        ],
        { description: "The video's rating from the Commission de Contrôle des Films (Belgium)." },
      ),
    ),
    cnaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('cnaUnspecified'),
          Type.Literal('cnaAp'),
          Type.Literal('cna12'),
          Type.Literal('cna15'),
          Type.Literal('cna18'),
          Type.Literal('cna18plus'),
          Type.Literal('cnaUnrated'),
        ],
        {
          description:
            "The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).",
        },
      ),
    ),
    cncRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('cncUnspecified'),
          Type.Literal('cncT'),
          Type.Literal('cnc10'),
          Type.Literal('cnc12'),
          Type.Literal('cnc16'),
          Type.Literal('cnc18'),
          Type.Literal('cncE'),
          Type.Literal('cncInterdiction'),
          Type.Literal('cncUnrated'),
        ],
        { description: 'Rating system in France - Commission de classification cinematographique' },
      ),
    ),
    csaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('csaUnspecified'),
          Type.Literal('csaT'),
          Type.Literal('csa10'),
          Type.Literal('csa12'),
          Type.Literal('csa16'),
          Type.Literal('csa18'),
          Type.Literal('csaInterdiction'),
          Type.Literal('csaUnrated'),
        ],
        {
          description:
            "The video's rating from France's Conseil supérieur de l’audiovisuel, which rates broadcast content.",
        },
      ),
    ),
    cscfRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('cscfUnspecified'),
          Type.Literal('cscfAl'),
          Type.Literal('cscfA'),
          Type.Literal('cscf6'),
          Type.Literal('cscf9'),
          Type.Literal('cscf12'),
          Type.Literal('cscf16'),
          Type.Literal('cscf18'),
          Type.Literal('cscfUnrated'),
        ],
        {
          description:
            "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
        },
      ),
    ),
    czfilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('czfilmUnspecified'),
          Type.Literal('czfilmU'),
          Type.Literal('czfilm12'),
          Type.Literal('czfilm14'),
          Type.Literal('czfilm18'),
          Type.Literal('czfilmUnrated'),
        ],
        { description: "The video's rating in the Czech Republic." },
      ),
    ),
    djctqRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('djctqUnspecified'),
          Type.Literal('djctqL'),
          Type.Literal('djctq10'),
          Type.Literal('djctq12'),
          Type.Literal('djctq14'),
          Type.Literal('djctq16'),
          Type.Literal('djctq18'),
          Type.Literal('djctqEr'),
          Type.Literal('djctqL10'),
          Type.Literal('djctqL12'),
          Type.Literal('djctqL14'),
          Type.Literal('djctqL16'),
          Type.Literal('djctqL18'),
          Type.Literal('djctq1012'),
          Type.Literal('djctq1014'),
          Type.Literal('djctq1016'),
          Type.Literal('djctq1018'),
          Type.Literal('djctq1214'),
          Type.Literal('djctq1216'),
          Type.Literal('djctq1218'),
          Type.Literal('djctq1416'),
          Type.Literal('djctq1418'),
          Type.Literal('djctq1618'),
          Type.Literal('djctqUnrated'),
        ],
        {
          description:
            "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCQT - Brazil) rating.",
        },
      ),
    ),
    djctqRatingReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('djctqRatingReasonUnspecified'),
          Type.Literal('djctqViolence'),
          Type.Literal('djctqExtremeViolence'),
          Type.Literal('djctqSexualContent'),
          Type.Literal('djctqNudity'),
          Type.Literal('djctqSex'),
          Type.Literal('djctqExplicitSex'),
          Type.Literal('djctqDrugs'),
          Type.Literal('djctqLegalDrugs'),
          Type.Literal('djctqIllegalDrugs'),
          Type.Literal('djctqInappropriateLanguage'),
          Type.Literal('djctqCriminalActs'),
          Type.Literal('djctqImpactingContent'),
        ]),
        { description: 'Reasons that explain why the video received its DJCQT (Brazil) rating.' },
      ),
    ),
    ecbmctRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('ecbmctUnspecified'),
          Type.Literal('ecbmctG'),
          Type.Literal('ecbmct7a'),
          Type.Literal('ecbmct7plus'),
          Type.Literal('ecbmct13a'),
          Type.Literal('ecbmct13plus'),
          Type.Literal('ecbmct15a'),
          Type.Literal('ecbmct15plus'),
          Type.Literal('ecbmct18plus'),
          Type.Literal('ecbmctUnrated'),
        ],
        {
          description:
            'Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism',
        },
      ),
    ),
    eefilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('eefilmUnspecified'),
          Type.Literal('eefilmPere'),
          Type.Literal('eefilmL'),
          Type.Literal('eefilmMs6'),
          Type.Literal('eefilmK6'),
          Type.Literal('eefilmMs12'),
          Type.Literal('eefilmK12'),
          Type.Literal('eefilmK14'),
          Type.Literal('eefilmK16'),
          Type.Literal('eefilmUnrated'),
        ],
        { description: "The video's rating in Estonia." },
      ),
    ),
    egfilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('egfilmUnspecified'),
          Type.Literal('egfilmGn'),
          Type.Literal('egfilm18'),
          Type.Literal('egfilmBn'),
          Type.Literal('egfilmUnrated'),
        ],
        { description: "The video's rating in Egypt." },
      ),
    ),
    eirinRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('eirinUnspecified'),
          Type.Literal('eirinG'),
          Type.Literal('eirinPg12'),
          Type.Literal('eirinR15plus'),
          Type.Literal('eirinR18plus'),
          Type.Literal('eirinUnrated'),
        ],
        { description: "The video's Eirin (映倫) rating. Eirin is the Japanese rating system." },
      ),
    ),
    fcbmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('fcbmUnspecified'),
          Type.Literal('fcbmU'),
          Type.Literal('fcbmPg13'),
          Type.Literal('fcbmP13'),
          Type.Literal('fcbm18'),
          Type.Literal('fcbm18sx'),
          Type.Literal('fcbm18pa'),
          Type.Literal('fcbm18sg'),
          Type.Literal('fcbm18pl'),
          Type.Literal('fcbmUnrated'),
        ],
        { description: "The video's rating from Malaysia's Film Censorship Board." },
      ),
    ),
    fcoRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('fcoUnspecified'),
          Type.Literal('fcoI'),
          Type.Literal('fcoIia'),
          Type.Literal('fcoIib'),
          Type.Literal('fcoIi'),
          Type.Literal('fcoIii'),
          Type.Literal('fcoUnrated'),
        ],
        {
          description:
            "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
        },
      ),
    ),
    fmocRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('fmocUnspecified'),
          Type.Literal('fmocU'),
          Type.Literal('fmoc10'),
          Type.Literal('fmoc12'),
          Type.Literal('fmoc16'),
          Type.Literal('fmoc18'),
          Type.Literal('fmocE'),
          Type.Literal('fmocUnrated'),
        ],
        {
          description:
            'This property has been deprecated. Use the contentDetails.contentRating.cncRating instead.',
          deprecated: true,
        },
      ),
    ),
    fpbRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('fpbUnspecified'),
          Type.Literal('fpbA'),
          Type.Literal('fpbPg'),
          Type.Literal('fpb79Pg'),
          Type.Literal('fpb1012Pg'),
          Type.Literal('fpb13'),
          Type.Literal('fpb16'),
          Type.Literal('fpb18'),
          Type.Literal('fpbX18'),
          Type.Literal('fpbXx'),
          Type.Literal('fpbUnrated'),
          Type.Literal('fpb10'),
        ],
        { description: "The video's rating from South Africa's Film and Publication Board." },
      ),
    ),
    fpbRatingReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('fpbRatingReasonUnspecified'),
          Type.Literal('fpbBlasphemy'),
          Type.Literal('fpbLanguage'),
          Type.Literal('fpbNudity'),
          Type.Literal('fpbPrejudice'),
          Type.Literal('fpbSex'),
          Type.Literal('fpbViolence'),
          Type.Literal('fpbDrugs'),
          Type.Literal('fpbSexualViolence'),
          Type.Literal('fpbHorror'),
          Type.Literal('fpbCriminalTechniques'),
          Type.Literal('fpbImitativeActsTechniques'),
        ]),
        {
          description: 'Reasons that explain why the video received its FPB (South Africa) rating.',
        },
      ),
    ),
    fskRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('fskUnspecified'),
          Type.Literal('fsk0'),
          Type.Literal('fsk6'),
          Type.Literal('fsk12'),
          Type.Literal('fsk16'),
          Type.Literal('fsk18'),
          Type.Literal('fskUnrated'),
        ],
        {
          description:
            "The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.",
        },
      ),
    ),
    grfilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('grfilmUnspecified'),
          Type.Literal('grfilmK'),
          Type.Literal('grfilmE'),
          Type.Literal('grfilmK12'),
          Type.Literal('grfilmK13'),
          Type.Literal('grfilmK15'),
          Type.Literal('grfilmK17'),
          Type.Literal('grfilmK18'),
          Type.Literal('grfilmUnrated'),
        ],
        { description: "The video's rating in Greece." },
      ),
    ),
    icaaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('icaaUnspecified'),
          Type.Literal('icaaApta'),
          Type.Literal('icaa7'),
          Type.Literal('icaa12'),
          Type.Literal('icaa13'),
          Type.Literal('icaa16'),
          Type.Literal('icaa18'),
          Type.Literal('icaaX'),
          Type.Literal('icaaUnrated'),
        ],
        {
          description:
            "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
        },
      ),
    ),
    ifcoRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('ifcoUnspecified'),
          Type.Literal('ifcoG'),
          Type.Literal('ifcoPg'),
          Type.Literal('ifco12'),
          Type.Literal('ifco12a'),
          Type.Literal('ifco15'),
          Type.Literal('ifco15a'),
          Type.Literal('ifco16'),
          Type.Literal('ifco18'),
          Type.Literal('ifcoUnrated'),
        ],
        {
          description:
            "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the IFCO website for more information.",
        },
      ),
    ),
    ilfilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('ilfilmUnspecified'),
          Type.Literal('ilfilmAa'),
          Type.Literal('ilfilm12'),
          Type.Literal('ilfilm14'),
          Type.Literal('ilfilm16'),
          Type.Literal('ilfilm18'),
          Type.Literal('ilfilmUnrated'),
        ],
        { description: "The video's rating in Israel." },
      ),
    ),
    incaaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('incaaUnspecified'),
          Type.Literal('incaaAtp'),
          Type.Literal('incaaSam13'),
          Type.Literal('incaaSam16'),
          Type.Literal('incaaSam18'),
          Type.Literal('incaaC'),
          Type.Literal('incaaUnrated'),
        ],
        {
          description:
            "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
        },
      ),
    ),
    kfcbRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('kfcbUnspecified'),
          Type.Literal('kfcbG'),
          Type.Literal('kfcbPg'),
          Type.Literal('kfcb16plus'),
          Type.Literal('kfcbR'),
          Type.Literal('kfcbUnrated'),
        ],
        { description: "The video's rating from the Kenya Film Classification Board." },
      ),
    ),
    kijkwijzerRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('kijkwijzerUnspecified'),
          Type.Literal('kijkwijzerAl'),
          Type.Literal('kijkwijzer6'),
          Type.Literal('kijkwijzer9'),
          Type.Literal('kijkwijzer12'),
          Type.Literal('kijkwijzer16'),
          Type.Literal('kijkwijzer18'),
          Type.Literal('kijkwijzerUnrated'),
        ],
        {
          description:
            "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
        },
      ),
    ),
    kmrbRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('kmrbUnspecified'),
          Type.Literal('kmrbAll'),
          Type.Literal('kmrb12plus'),
          Type.Literal('kmrb15plus'),
          Type.Literal('kmrbTeenr'),
          Type.Literal('kmrbR'),
          Type.Literal('kmrbUnrated'),
        ],
        {
          description:
            "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
        },
      ),
    ),
    lsfRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('lsfUnspecified'),
          Type.Literal('lsfSu'),
          Type.Literal('lsfA'),
          Type.Literal('lsfBo'),
          Type.Literal('lsf13'),
          Type.Literal('lsfR'),
          Type.Literal('lsf17'),
          Type.Literal('lsfD'),
          Type.Literal('lsf21'),
          Type.Literal('lsfUnrated'),
        ],
        { description: "The video's rating from Indonesia's Lembaga Sensor Film." },
      ),
    ),
    mccaaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mccaaUnspecified'),
          Type.Literal('mccaaU'),
          Type.Literal('mccaaPg'),
          Type.Literal('mccaa12a'),
          Type.Literal('mccaa12'),
          Type.Literal('mccaa14'),
          Type.Literal('mccaa15'),
          Type.Literal('mccaa16'),
          Type.Literal('mccaa18'),
          Type.Literal('mccaaUnrated'),
        ],
        { description: "The video's rating from Malta's Film Age-Classification Board." },
      ),
    ),
    mccypRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mccypUnspecified'),
          Type.Literal('mccypA'),
          Type.Literal('mccyp7'),
          Type.Literal('mccyp11'),
          Type.Literal('mccyp15'),
          Type.Literal('mccypUnrated'),
        ],
        {
          description:
            "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
        },
      ),
    ),
    mcstRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mcstUnspecified'),
          Type.Literal('mcstP'),
          Type.Literal('mcst0'),
          Type.Literal('mcstC13'),
          Type.Literal('mcstC16'),
          Type.Literal('mcst16plus'),
          Type.Literal('mcstC18'),
          Type.Literal('mcstGPg'),
          Type.Literal('mcstUnrated'),
        ],
        { description: "The video's rating system for Vietnam - MCST" },
      ),
    ),
    mdaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mdaUnspecified'),
          Type.Literal('mdaG'),
          Type.Literal('mdaPg'),
          Type.Literal('mdaPg13'),
          Type.Literal('mdaNc16'),
          Type.Literal('mdaM18'),
          Type.Literal('mdaR21'),
          Type.Literal('mdaUnrated'),
        ],
        {
          description:
            "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, it's Board of Film Censors (BFC).",
        },
      ),
    ),
    medietilsynetRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('medietilsynetUnspecified'),
          Type.Literal('medietilsynetA'),
          Type.Literal('medietilsynet6'),
          Type.Literal('medietilsynet7'),
          Type.Literal('medietilsynet9'),
          Type.Literal('medietilsynet11'),
          Type.Literal('medietilsynet12'),
          Type.Literal('medietilsynet15'),
          Type.Literal('medietilsynet18'),
          Type.Literal('medietilsynetUnrated'),
        ],
        { description: "The video's rating from Medietilsynet, the Norwegian Media Authority." },
      ),
    ),
    mekuRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mekuUnspecified'),
          Type.Literal('mekuS'),
          Type.Literal('meku7'),
          Type.Literal('meku12'),
          Type.Literal('meku16'),
          Type.Literal('meku18'),
          Type.Literal('mekuUnrated'),
        ],
        {
          description:
            "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
        },
      ),
    ),
    menaMpaaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('menaMpaaUnspecified'),
          Type.Literal('menaMpaaG'),
          Type.Literal('menaMpaaPg'),
          Type.Literal('menaMpaaPg13'),
          Type.Literal('menaMpaaR'),
          Type.Literal('menaMpaaUnrated'),
        ],
        {
          description:
            'The rating system for MENA countries, a clone of MPAA. It is needed to prevent titles go live w/o additional QC check, since some of them can be inappropriate for the countries at all. See b/33408548 for more details.',
        },
      ),
    ),
    mibacRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mibacUnspecified'),
          Type.Literal('mibacT'),
          Type.Literal('mibacVap'),
          Type.Literal('mibacVm6'),
          Type.Literal('mibacVm12'),
          Type.Literal('mibacVm14'),
          Type.Literal('mibacVm16'),
          Type.Literal('mibacVm18'),
          Type.Literal('mibacUnrated'),
        ],
        {
          description:
            "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
        },
      ),
    ),
    mocRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mocUnspecified'),
          Type.Literal('mocE'),
          Type.Literal('mocT'),
          Type.Literal('moc7'),
          Type.Literal('moc12'),
          Type.Literal('moc15'),
          Type.Literal('moc18'),
          Type.Literal('mocX'),
          Type.Literal('mocBanned'),
          Type.Literal('mocUnrated'),
        ],
        { description: "The video's Ministerio de Cultura (Colombia) rating." },
      ),
    ),
    moctwRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('moctwUnspecified'),
          Type.Literal('moctwG'),
          Type.Literal('moctwP'),
          Type.Literal('moctwPg'),
          Type.Literal('moctwR'),
          Type.Literal('moctwUnrated'),
          Type.Literal('moctwR12'),
          Type.Literal('moctwR15'),
        ],
        { description: "The video's rating from Taiwan's Ministry of Culture (文化部)." },
      ),
    ),
    mpaaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mpaaUnspecified'),
          Type.Literal('mpaaG'),
          Type.Literal('mpaaPg'),
          Type.Literal('mpaaPg13'),
          Type.Literal('mpaaR'),
          Type.Literal('mpaaNc17'),
          Type.Literal('mpaaX'),
          Type.Literal('mpaaUnrated'),
        ],
        { description: "The video's Motion Picture Association of America (MPAA) rating." },
      ),
    ),
    mpaatRating: Type.Optional(
      Type.Union(
        [Type.Literal('mpaatUnspecified'), Type.Literal('mpaatGb'), Type.Literal('mpaatRb')],
        {
          description:
            'The rating system for trailer, DVD, and Ad in the US. See http://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html.',
        },
      ),
    ),
    mtrcbRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('mtrcbUnspecified'),
          Type.Literal('mtrcbG'),
          Type.Literal('mtrcbPg'),
          Type.Literal('mtrcbR13'),
          Type.Literal('mtrcbR16'),
          Type.Literal('mtrcbR18'),
          Type.Literal('mtrcbX'),
          Type.Literal('mtrcbUnrated'),
        ],
        {
          description:
            "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
        },
      ),
    ),
    nbcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('nbcUnspecified'),
          Type.Literal('nbcG'),
          Type.Literal('nbcPg'),
          Type.Literal('nbc12plus'),
          Type.Literal('nbc15plus'),
          Type.Literal('nbc18plus'),
          Type.Literal('nbc18plusr'),
          Type.Literal('nbcPu'),
          Type.Literal('nbcUnrated'),
        ],
        { description: "The video's rating from the Maldives National Bureau of Classification." },
      ),
    ),
    nbcplRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('nbcplUnspecified'),
          Type.Literal('nbcplI'),
          Type.Literal('nbcplIi'),
          Type.Literal('nbcplIii'),
          Type.Literal('nbcplIv'),
          Type.Literal('nbcpl18plus'),
          Type.Literal('nbcplUnrated'),
        ],
        { description: "The video's rating in Poland." },
      ),
    ),
    nfrcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('nfrcUnspecified'),
          Type.Literal('nfrcA'),
          Type.Literal('nfrcB'),
          Type.Literal('nfrcC'),
          Type.Literal('nfrcD'),
          Type.Literal('nfrcX'),
          Type.Literal('nfrcUnrated'),
        ],
        { description: "The video's rating from the Bulgarian National Film Center." },
      ),
    ),
    nfvcbRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('nfvcbUnspecified'),
          Type.Literal('nfvcbG'),
          Type.Literal('nfvcbPg'),
          Type.Literal('nfvcb12'),
          Type.Literal('nfvcb12a'),
          Type.Literal('nfvcb15'),
          Type.Literal('nfvcb18'),
          Type.Literal('nfvcbRe'),
          Type.Literal('nfvcbUnrated'),
        ],
        { description: "The video's rating from Nigeria's National Film and Video Censors Board." },
      ),
    ),
    nkclvRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('nkclvUnspecified'),
          Type.Literal('nkclvU'),
          Type.Literal('nkclv7plus'),
          Type.Literal('nkclv12plus'),
          Type.Literal('nkclv16plus'),
          Type.Literal('nkclv18plus'),
          Type.Literal('nkclvUnrated'),
        ],
        {
          description:
            "The video's rating from the Nacionãlais Kino centrs (National Film Centre of Latvia).",
        },
      ),
    ),
    nmcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('nmcUnspecified'),
          Type.Literal('nmcG'),
          Type.Literal('nmcPg'),
          Type.Literal('nmcPg13'),
          Type.Literal('nmcPg15'),
          Type.Literal('nmc15plus'),
          Type.Literal('nmc18plus'),
          Type.Literal('nmc18tc'),
          Type.Literal('nmcUnrated'),
        ],
        { description: 'The National Media Council ratings system for United Arab Emirates.' },
      ),
    ),
    oflcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('oflcUnspecified'),
          Type.Literal('oflcG'),
          Type.Literal('oflcPg'),
          Type.Literal('oflcM'),
          Type.Literal('oflcR13'),
          Type.Literal('oflcR15'),
          Type.Literal('oflcR16'),
          Type.Literal('oflcR18'),
          Type.Literal('oflcUnrated'),
          Type.Literal('oflcRp13'),
          Type.Literal('oflcRp16'),
          Type.Literal('oflcRp18'),
        ],
        {
          description:
            "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
        },
      ),
    ),
    pefilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('pefilmUnspecified'),
          Type.Literal('pefilmPt'),
          Type.Literal('pefilmPg'),
          Type.Literal('pefilm14'),
          Type.Literal('pefilm18'),
          Type.Literal('pefilmUnrated'),
        ],
        { description: "The video's rating in Peru." },
      ),
    ),
    rcnofRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('rcnofUnspecified'),
          Type.Literal('rcnofI'),
          Type.Literal('rcnofIi'),
          Type.Literal('rcnofIii'),
          Type.Literal('rcnofIv'),
          Type.Literal('rcnofV'),
          Type.Literal('rcnofVi'),
          Type.Literal('rcnofUnrated'),
        ],
        {
          description:
            "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
        },
      ),
    ),
    resorteviolenciaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('resorteviolenciaUnspecified'),
          Type.Literal('resorteviolenciaA'),
          Type.Literal('resorteviolenciaB'),
          Type.Literal('resorteviolenciaC'),
          Type.Literal('resorteviolenciaD'),
          Type.Literal('resorteviolenciaE'),
          Type.Literal('resorteviolenciaUnrated'),
        ],
        { description: "The video's rating in Venezuela." },
      ),
    ),
    rtcRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('rtcUnspecified'),
          Type.Literal('rtcAa'),
          Type.Literal('rtcA'),
          Type.Literal('rtcB'),
          Type.Literal('rtcB15'),
          Type.Literal('rtcC'),
          Type.Literal('rtcD'),
          Type.Literal('rtcUnrated'),
        ],
        {
          description:
            "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
        },
      ),
    ),
    rteRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('rteUnspecified'),
          Type.Literal('rteGa'),
          Type.Literal('rteCh'),
          Type.Literal('rtePs'),
          Type.Literal('rteMa'),
          Type.Literal('rteUnrated'),
        ],
        { description: "The video's rating from Ireland's Raidió Teilifís Éireann." },
      ),
    ),
    russiaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('russiaUnspecified'),
          Type.Literal('russia0'),
          Type.Literal('russia6'),
          Type.Literal('russia12'),
          Type.Literal('russia16'),
          Type.Literal('russia18'),
          Type.Literal('russiaUnrated'),
        ],
        {
          description:
            "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
        },
      ),
    ),
    skfilmRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('skfilmUnspecified'),
          Type.Literal('skfilmG'),
          Type.Literal('skfilmP2'),
          Type.Literal('skfilmP5'),
          Type.Literal('skfilmP8'),
          Type.Literal('skfilmUnrated'),
        ],
        { description: "The video's rating in Slovakia." },
      ),
    ),
    smaisRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('smaisUnspecified'),
          Type.Literal('smaisL'),
          Type.Literal('smais7'),
          Type.Literal('smais12'),
          Type.Literal('smais14'),
          Type.Literal('smais16'),
          Type.Literal('smais18'),
          Type.Literal('smaisUnrated'),
        ],
        { description: "The video's rating in Iceland." },
      ),
    ),
    smsaRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('smsaUnspecified'),
          Type.Literal('smsaA'),
          Type.Literal('smsa7'),
          Type.Literal('smsa11'),
          Type.Literal('smsa15'),
          Type.Literal('smsaUnrated'),
        ],
        {
          description:
            "The video's rating from Statens medieråd (Sweden's National Media Council).",
        },
      ),
    ),
    tvpgRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('tvpgUnspecified'),
          Type.Literal('tvpgY'),
          Type.Literal('tvpgY7'),
          Type.Literal('tvpgY7Fv'),
          Type.Literal('tvpgG'),
          Type.Literal('tvpgPg'),
          Type.Literal('pg14'),
          Type.Literal('tvpgMa'),
          Type.Literal('tvpgUnrated'),
        ],
        { description: "The video's TV Parental Guidelines (TVPG) rating." },
      ),
    ),
    ytRating: Type.Optional(
      Type.Union([Type.Literal('ytUnspecified'), Type.Literal('ytAgeRestricted')], {
        description: 'A rating that YouTube uses to identify age-restricted content.',
      }),
    ),
  },
  {
    ref: 'ContentRating',
    description:
      'Ratings schemes. The country-specific ratings are mostly for movies and shows. LINT.IfChange',
  },
)

export type ContentRating = Static<typeof ContentRatingSchema>

export const CuepointSchema = Type.Object(
  {
    cueType: Type.Optional(
      Type.Union([Type.Literal('cueTypeUnspecified'), Type.Literal('cueTypeAd')]),
    ),
    durationSecs: Type.Optional(Type.Integer({ description: 'The duration of this cuepoint.' })),
    etag: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ description: 'The identifier for cuepoint resource.' })),
    insertionOffsetTimeMs: Type.Optional(
      Type.String({
        description:
          'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
      }),
    ),
    walltimeMs: Type.Optional(
      Type.String({
        description:
          'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
      }),
    ),
  },
  {
    ref: 'Cuepoint',
    description:
      'Note that there may be a 5-second end-point resolution issue. For instance, if a cuepoint comes in for 22:03:27, we may stuff the cuepoint into 22:03:25 or 22:03:30, depending. This is an artifact of HLS.',
  },
)

export type Cuepoint = Static<typeof CuepointSchema>

export const CuepointScheduleSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'This field is semantically required. If it is set false or not set, other fields in this message will be ignored.',
      }),
    ),
    pauseAdsUntil: Type.Optional(
      Type.String({
        description:
          'If set, automatic cuepoint insertion is paused until this timestamp ("No Ad Zone"). The value is specified in ISO 8601 format.',
      }),
    ),
    repeatIntervalSecs: Type.Optional(
      Type.Integer({
        description:
          'Interval frequency in seconds that api uses to insert cuepoints automatically.',
      }),
    ),
    scheduleStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('scheduleStrategyUnspecified'),
          Type.Literal('concurrent'),
          Type.Literal('nonConcurrent'),
        ],
        { description: 'The strategy to use when scheduling cuepoints.' },
      ),
    ),
  },
  {
    ref: 'CuepointSchedule',
    description: 'Schedule to insert cuepoints into a broadcast by ads automator.',
  },
)

export type CuepointSchedule = Static<typeof CuepointScheduleSchema>

export const GeoPointSchema = Type.Object(
  {
    altitude: Type.Optional(
      Type.Number({ description: 'Altitude above the reference ellipsoid, in meters.' }),
    ),
    latitude: Type.Optional(Type.Number({ description: 'Latitude in degrees.' })),
    longitude: Type.Optional(Type.Number({ description: 'Longitude in degrees.' })),
  },
  { ref: 'GeoPoint', description: 'Geographical coordinates of a point, in WGS84.' },
)

export type GeoPoint = Static<typeof GeoPointSchema>

export const I18nLanguageSnippetSchema = Type.Object(
  {
    hl: Type.Optional(
      Type.String({ description: 'A short BCP-47 code that uniquely identifies a language.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The human-readable name of the language in the language itself.',
      }),
    ),
  },
  {
    ref: 'I18nLanguageSnippet',
    description:
      'Basic details about an i18n language, such as language code and human-readable name.',
  },
)

export type I18nLanguageSnippet = Static<typeof I18nLanguageSnippetSchema>

export const I18nLanguageSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the i18n language.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguage".',
        default: 'youtube#i18nLanguage',
      }),
    ),
    snippet: Type.Optional(I18nLanguageSnippetSchema),
  },
  {
    ref: 'I18nLanguage',
    description:
      'An *i18nLanguage* resource identifies a UI language currently supported by YouTube.',
  },
)

export type I18nLanguage = Static<typeof I18nLanguageSchema>

export const I18nLanguageListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
      }),
    ),
    items: Type.Optional(
      Type.Array(I18nLanguageSchema, {
        description:
          'A list of supported i18n languages. In this map, the i18n language ID is the map key, and its value is the corresponding i18nLanguage resource.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguageListResponse".',
        default: 'youtube#i18nLanguageListResponse',
      }),
    ),
    visitorId: Type.Optional(Type.String({ description: 'The visitorId identifies the visitor.' })),
  },
  { ref: 'I18nLanguageListResponse' },
)

export type I18nLanguageListResponse = Static<typeof I18nLanguageListResponseSchema>

export const I18nRegionSnippetSchema = Type.Object(
  {
    gl: Type.Optional(
      Type.String({ description: 'The region code as a 2-letter ISO country code.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The human-readable name of the region.' })),
  },
  {
    ref: 'I18nRegionSnippet',
    description: 'Basic details about an i18n region, such as region code and human-readable name.',
  },
)

export type I18nRegionSnippet = Static<typeof I18nRegionSnippetSchema>

export const I18nRegionSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the i18n region.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegion".',
        default: 'youtube#i18nRegion',
      }),
    ),
    snippet: Type.Optional(I18nRegionSnippetSchema),
  },
  {
    ref: 'I18nRegion',
    description: 'A *i18nRegion* resource identifies a region where YouTube is available.',
  },
)

export type I18nRegion = Static<typeof I18nRegionSchema>

export const I18nRegionListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(I18nRegionSchema, {
        description:
          'A list of regions where YouTube is available. In this map, the i18n region ID is the map key, and its value is the corresponding i18nRegion resource.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegionListResponse".',
        default: 'youtube#i18nRegionListResponse',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'I18nRegionListResponse' },
)

export type I18nRegionListResponse = Static<typeof I18nRegionListResponseSchema>

export const InvideoPositionSchema = Type.Object(
  {
    cornerPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('topLeft'),
          Type.Literal('topRight'),
          Type.Literal('bottomLeft'),
          Type.Literal('bottomRight'),
        ],
        { description: 'Describes in which corner of the video the visual widget will appear.' },
      ),
    ),
    type: Type.Optional(Type.Literal('corner', { description: 'Defines the position type.' })),
  },
  {
    ref: 'InvideoPosition',
    description:
      'Describes the spatial position of a visual widget inside a video. It is a union of various position types, out of which only will be set one.',
  },
)

export type InvideoPosition = Static<typeof InvideoPositionSchema>

export const InvideoTimingSchema = Type.Object(
  {
    durationMs: Type.Optional(
      Type.String({
        description:
          'Defines the duration in milliseconds for which the promotion should be displayed. If missing, the client should use the default.',
      }),
    ),
    offsetMs: Type.Optional(
      Type.String({
        description:
          'Defines the time at which the promotion will appear. Depending on the value of type the value of the offsetMs field will represent a time offset from the start or from the end of the video, expressed in milliseconds.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('offsetFromStart'), Type.Literal('offsetFromEnd')], {
        description:
          'Describes a timing type. If the value is offsetFromStart, then the offsetMs field represents an offset from the start of the video. If the value is offsetFromEnd, then the offsetMs field represents an offset from the end of the video.',
      }),
    ),
  },
  {
    ref: 'InvideoTiming',
    description: 'Describes a temporal position of a visual widget inside a video.',
  },
)

export type InvideoTiming = Static<typeof InvideoTimingSchema>

export const InvideoBrandingSchema = Type.Object(
  {
    imageBytes: Type.Optional(
      Type.String({
        description: 'The bytes the uploaded image. Only used in api to youtube communication.',
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'The url of the uploaded image. Only used in apiary to api communication.',
      }),
    ),
    position: Type.Optional(InvideoPositionSchema),
    targetChannelId: Type.Optional(
      Type.String({
        description:
          'The channel to which this branding links. If not present it defaults to the current channel.',
      }),
    ),
    timing: Type.Optional(InvideoTimingSchema),
  },
  { ref: 'InvideoBranding', description: 'LINT.IfChange Describes an invideo branding.' },
)

export type InvideoBranding = Static<typeof InvideoBrandingSchema>

export const LevelDetailsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The name that should be used when referring to this level.' }),
    ),
  },
  { ref: 'LevelDetails' },
)

export type LevelDetails = Static<typeof LevelDetailsSchema>

export const MonitorStreamInfoSchema = Type.Object(
  {
    broadcastStreamDelayMs: Type.Optional(
      Type.Integer({
        description:
          'If you have set the enableMonitorStream property to true, then this property determines the length of the live broadcast delay.',
      }),
    ),
    embedHtml: Type.Optional(
      Type.String({ description: 'HTML code that embeds a player that plays the monitor stream.' }),
    ),
    enableMonitorStream: Type.Optional(
      Type.Boolean({
        description:
          "This value determines whether the monitor stream is enabled for the broadcast. If the monitor stream is enabled, then YouTube will broadcast the event content on a special stream intended only for the broadcaster's consumption. The broadcaster can use the stream to review the event content and also to identify the optimal times to insert cuepoints. You need to set this value to true if you intend to have a broadcast delay for your event. *Note:* This property cannot be updated once the broadcast is in the testing or live state.",
      }),
    ),
  },
  { ref: 'MonitorStreamInfo', description: 'Settings and Info of the monitor stream' },
)

export type MonitorStreamInfo = Static<typeof MonitorStreamInfoSchema>

export const LiveBroadcastContentDetailsSchema = Type.Object(
  {
    boundStreamId: Type.Optional(
      Type.String({
        description: 'This value uniquely identifies the live stream bound to the broadcast.',
      }),
    ),
    boundStreamLastUpdateTimeMs: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time that the live stream referenced by boundStreamId was last updated.',
      }),
    ),
    closedCaptionsType: Type.Optional(
      Type.Union([
        Type.Literal('closedCaptionsTypeUnspecified'),
        Type.Literal('closedCaptionsDisabled'),
        Type.Literal('closedCaptionsHttpPost'),
        Type.Literal('closedCaptionsEmbedded'),
      ]),
    ),
    enableAutoStart: Type.Optional(
      Type.Boolean({
        description:
          'This setting indicates whether auto start is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
      }),
    ),
    enableAutoStop: Type.Optional(
      Type.Boolean({
        description:
          'This setting indicates whether auto stop is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
      }),
    ),
    enableClosedCaptions: Type.Optional(
      Type.Boolean({
        description:
          'This setting indicates whether HTTP POST closed captioning is enabled for this broadcast. The ingestion URL of the closed captions is returned through the liveStreams API. This is mutually exclusive with using the closed_captions_type property, and is equivalent to setting closed_captions_type to CLOSED_CAPTIONS_HTTP_POST.',
        deprecated: true,
      }),
    ),
    enableContentEncryption: Type.Optional(
      Type.Boolean({
        description:
          'This setting indicates whether YouTube should enable content encryption for the broadcast.',
      }),
    ),
    enableDvr: Type.Optional(
      Type.Boolean({
        description:
          "This setting determines whether viewers can access DVR controls while watching the video. DVR controls enable the viewer to control the video playback experience by pausing, rewinding, or fast forwarding content. The default value for this property is true. *Important:* You must set the value to true and also set the enableArchive property's value to true if you want to make playback available immediately after the broadcast ends.",
      }),
    ),
    enableEmbed: Type.Optional(
      Type.Boolean({
        description:
          'This setting indicates whether the broadcast video can be played in an embedded player. If you choose to archive the video (using the enableArchive property), this setting will also apply to the archived video.',
      }),
    ),
    enableLowLatency: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this broadcast has low latency enabled.',
        deprecated: true,
      }),
    ),
    latencyPreference: Type.Optional(
      Type.Union(
        [
          Type.Literal('latencyPreferenceUnspecified'),
          Type.Literal('normal'),
          Type.Literal('low'),
          Type.Literal('ultraLow'),
        ],
        {
          description:
            'If both this and enable_low_latency are set, they must match. LATENCY_NORMAL should match enable_low_latency=false LATENCY_LOW should match enable_low_latency=true LATENCY_ULTRA_LOW should have enable_low_latency omitted.',
        },
      ),
    ),
    mesh: Type.Optional(
      Type.String({
        description:
          'The mesh for projecting the video if projection is mesh. The mesh value must be a UTF-8 string containing the base-64 encoding of 3D mesh data that follows the Spherical Video V2 RFC specification for an mshp box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.',
      }),
    ),
    monitorStream: Type.Optional(MonitorStreamInfoSchema),
    projection: Type.Optional(
      Type.Union(
        [
          Type.Literal('projectionUnspecified'),
          Type.Literal('rectangular'),
          Type.Literal('360'),
          Type.Literal('mesh'),
        ],
        { description: 'The projection format of this broadcast. This defaults to rectangular.' },
      ),
    ),
    recordFromStart: Type.Optional(
      Type.Boolean({
        description:
          "Automatically start recording after the event goes live. The default value for this property is true. *Important:* You must also set the enableDvr property's value to true if you want the playback to be available immediately after the broadcast ends. If you set this property's value to true but do not also set the enableDvr property to true, there may be a delay of around one day before the archived video will be available for playback.",
      }),
    ),
    startWithSlate: Type.Optional(
      Type.Boolean({
        description:
          "This setting indicates whether the broadcast should automatically begin with an in-stream slate when you update the broadcast's status to live. After updating the status, you then need to send a liveCuepoints.insert request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
      }),
    ),
    stereoLayout: Type.Optional(
      Type.Union(
        [
          Type.Literal('stereoLayoutUnspecified'),
          Type.Literal('mono'),
          Type.Literal('leftRight'),
          Type.Literal('topBottom'),
        ],
        { description: 'The 3D stereo layout of this broadcast. This defaults to mono.' },
      ),
    ),
  },
  { ref: 'LiveBroadcastContentDetails', description: 'Detailed settings of a broadcast.' },
)

export type LiveBroadcastContentDetails = Static<typeof LiveBroadcastContentDetailsSchema>

export const LiveBroadcastMonetizationDetailsSchema = Type.Object(
  { cuepointSchedule: Type.Optional(CuepointScheduleSchema) },
  { ref: 'LiveBroadcastMonetizationDetails', description: 'Monetization settings of a broadcast.' },
)

export type LiveBroadcastMonetizationDetails = Static<typeof LiveBroadcastMonetizationDetailsSchema>

export const LiveBroadcastSnippetSchema = Type.Object(
  {
    actualEndTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
      }),
    ),
    actualStartTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
      }),
    ),
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The broadcast's description. As with the title, you can set this field by modifying the broadcast resource or by setting the description field of the corresponding video resource.",
      }),
    ),
    isDefaultBroadcast: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this broadcast is the default broadcast. Internal only.',
      }),
    ),
    liveChatId: Type.Optional(
      Type.String({ description: 'The id of the live chat for this broadcast.' }),
    ),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
      }),
    ),
    scheduledEndTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the broadcast is scheduled to end.',
      }),
    ),
    scheduledStartTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the broadcast is scheduled to start.',
      }),
    ),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(
      Type.String({
        description:
          "The broadcast's title. Note that the broadcast represents exactly one YouTube video. You can set this field by modifying the broadcast resource or by setting the title field of the corresponding video resource.",
      }),
    ),
  },
  { ref: 'LiveBroadcastSnippet', description: 'Basic broadcast information.' },
)

export type LiveBroadcastSnippet = Static<typeof LiveBroadcastSnippetSchema>

export const LiveBroadcastStatisticsSchema = Type.Object(
  {
    concurrentViewers: Type.Optional(
      Type.String({
        description:
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
      }),
    ),
  },
  {
    ref: 'LiveBroadcastStatistics',
    description:
      'Statistics about the live broadcast. These represent a snapshot of the values at the time of the request. Statistics are only returned for live broadcasts.',
  },
)

export type LiveBroadcastStatistics = Static<typeof LiveBroadcastStatisticsSchema>

export const LiveBroadcastStatusSchema = Type.Object(
  {
    lifeCycleStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('lifeCycleStatusUnspecified'),
          Type.Literal('created'),
          Type.Literal('ready'),
          Type.Literal('testing'),
          Type.Literal('live'),
          Type.Literal('complete'),
          Type.Literal('revoked'),
          Type.Literal('testStarting'),
          Type.Literal('liveStarting'),
        ],
        {
          description:
            "The broadcast's status. The status can be updated using the API's liveBroadcasts.transition method.",
        },
      ),
    ),
    liveBroadcastPriority: Type.Optional(
      Type.Union(
        [
          Type.Literal('liveBroadcastPriorityUnspecified'),
          Type.Literal('low'),
          Type.Literal('normal'),
          Type.Literal('high'),
        ],
        { description: 'Priority of the live broadcast event (internal state).' },
      ),
    ),
    madeForKids: Type.Optional(
      Type.Boolean({
        description:
          'Whether the broadcast is made for kids or not, decided by YouTube instead of the creator. This field is read only.',
      }),
    ),
    privacyStatus: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')], {
        description:
          "The broadcast's privacy status. Note that the broadcast represents exactly one YouTube video, so the privacy settings are identical to those supported for videos. In addition, you can set this field by modifying the broadcast resource or by setting the privacyStatus field of the corresponding video resource.",
      }),
    ),
    recordingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('liveBroadcastRecordingStatusUnspecified'),
          Type.Literal('notRecording'),
          Type.Literal('recording'),
          Type.Literal('recorded'),
        ],
        { description: "The broadcast's recording status." },
      ),
    ),
    selfDeclaredMadeForKids: Type.Optional(
      Type.Boolean({
        description:
          'This field will be set to True if the creator declares the broadcast to be kids only: go/live-cw-work.',
      }),
    ),
  },
  { ref: 'LiveBroadcastStatus', description: 'Live broadcast state.' },
)

export type LiveBroadcastStatus = Static<typeof LiveBroadcastStatusSchema>

export const LiveBroadcastSchema = Type.Object(
  {
    contentDetails: Type.Optional(LiveBroadcastContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube assigns to uniquely identify the broadcast.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
        default: 'youtube#liveBroadcast',
      }),
    ),
    monetizationDetails: Type.Optional(LiveBroadcastMonetizationDetailsSchema),
    snippet: Type.Optional(LiveBroadcastSnippetSchema),
    statistics: Type.Optional(LiveBroadcastStatisticsSchema),
    status: Type.Optional(LiveBroadcastStatusSchema),
  },
  {
    ref: 'LiveBroadcast',
    description:
      'A *liveBroadcast* resource represents an event that will be streamed, via live video, on YouTube.',
  },
)

export type LiveBroadcast = Static<typeof LiveBroadcastSchema>

export const LiveBroadcastListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(LiveBroadcastSchema, {
        description: 'A list of broadcasts that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcastListResponse".',
        default: 'youtube#liveBroadcastListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'LiveBroadcastListResponse' },
)

export type LiveBroadcastListResponse = Static<typeof LiveBroadcastListResponseSchema>

export const LiveChatBanSnippetSchema = Type.Object(
  {
    banDurationSeconds: Type.Optional(
      Type.String({
        description: 'The duration of a ban, only filled if the ban has type TEMPORARY.',
      }),
    ),
    bannedUserDetails: Type.Optional(ChannelProfileDetailsSchema),
    liveChatId: Type.Optional(Type.String({ description: 'The chat this ban is pertinent to.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('liveChatBanTypeUnspecified'),
          Type.Literal('permanent'),
          Type.Literal('temporary'),
        ],
        { description: 'The type of ban.' },
      ),
    ),
  },
  { ref: 'LiveChatBanSnippet' },
)

export type LiveChatBanSnippet = Static<typeof LiveChatBanSnippetSchema>

export const LiveChatBanSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube assigns to uniquely identify the ban.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
        default: 'youtube#liveChatBan',
      }),
    ),
    snippet: Type.Optional(LiveChatBanSnippetSchema),
  },
  {
    ref: 'LiveChatBan',
    description: 'A `__liveChatBan__` resource represents a ban for a YouTube live chat.',
  },
)

export type LiveChatBan = Static<typeof LiveChatBanSchema>

export const LiveChatFanFundingEventDetailsSchema = Type.Object(
  {
    amountDisplayString: Type.Optional(
      Type.String({
        description: 'A rendered string that displays the fund amount and currency to the user.',
      }),
    ),
    amountMicros: Type.Optional(Type.String({ description: 'The amount of the fund.' })),
    currency: Type.Optional(
      Type.String({ description: 'The currency in which the fund was made.' }),
    ),
    userComment: Type.Optional(
      Type.String({ description: 'The comment added by the user to this fan funding event.' }),
    ),
  },
  { ref: 'LiveChatFanFundingEventDetails' },
)

export type LiveChatFanFundingEventDetails = Static<typeof LiveChatFanFundingEventDetailsSchema>

export const LiveChatGiftMembershipReceivedDetailsSchema = Type.Object(
  {
    associatedMembershipGiftingMessageId: Type.Optional(
      Type.String({
        description:
          "The ID of the membership gifting message that is related to this gift membership. This ID will always refer to a message whose type is 'membershipGiftingEvent'.",
      }),
    ),
    gifterChannelId: Type.Optional(
      Type.String({
        description:
          'The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.',
      }),
    ),
    memberLevelName: Type.Optional(
      Type.String({
        description:
          "The name of the Level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      }),
    ),
  },
  { ref: 'LiveChatGiftMembershipReceivedDetails' },
)

export type LiveChatGiftMembershipReceivedDetails = Static<
  typeof LiveChatGiftMembershipReceivedDetailsSchema
>

export const LiveChatMemberMilestoneChatDetailsSchema = Type.Object(
  {
    memberLevelName: Type.Optional(
      Type.String({
        description:
          "The name of the Level at which the viever is a member. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      }),
    ),
    memberMonth: Type.Optional(
      Type.Integer({
        description:
          'The total amount of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months as is being displayed to YouTube users.',
      }),
    ),
    userComment: Type.Optional(
      Type.String({
        description:
          'The comment added by the member to this Member Milestone Chat. This field is empty for messages without a comment from the member.',
      }),
    ),
  },
  { ref: 'LiveChatMemberMilestoneChatDetails' },
)

export type LiveChatMemberMilestoneChatDetails = Static<
  typeof LiveChatMemberMilestoneChatDetailsSchema
>

export const LiveChatMembershipGiftingDetailsSchema = Type.Object(
  {
    giftMembershipsCount: Type.Optional(
      Type.Integer({ description: 'The number of gift memberships purchased by the user.' }),
    ),
    giftMembershipsLevelName: Type.Optional(
      Type.String({
        description:
          "The name of the level of the gift memberships purchased by the user. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      }),
    ),
  },
  { ref: 'LiveChatMembershipGiftingDetails' },
)

export type LiveChatMembershipGiftingDetails = Static<typeof LiveChatMembershipGiftingDetailsSchema>

export const LiveChatMessageAuthorDetailsSchema = Type.Object(
  {
    channelId: Type.Optional(Type.String({ description: 'The YouTube channel ID.' })),
    channelUrl: Type.Optional(Type.String({ description: "The channel's URL." })),
    displayName: Type.Optional(Type.String({ description: "The channel's display name." })),
    isChatModerator: Type.Optional(
      Type.Boolean({ description: 'Whether the author is a moderator of the live chat.' }),
    ),
    isChatOwner: Type.Optional(
      Type.Boolean({ description: 'Whether the author is the owner of the live chat.' }),
    ),
    isChatSponsor: Type.Optional(
      Type.Boolean({ description: 'Whether the author is a sponsor of the live chat.' }),
    ),
    isVerified: Type.Optional(
      Type.Boolean({ description: "Whether the author's identity has been verified by YouTube." }),
    ),
    profileImageUrl: Type.Optional(Type.String({ description: "The channels's avatar URL." })),
  },
  { ref: 'LiveChatMessageAuthorDetails' },
)

export type LiveChatMessageAuthorDetails = Static<typeof LiveChatMessageAuthorDetailsSchema>

export const LiveChatMessageDeletedDetailsSchema = Type.Object(
  { deletedMessageId: Type.Optional(Type.String()) },
  { ref: 'LiveChatMessageDeletedDetails' },
)

export type LiveChatMessageDeletedDetails = Static<typeof LiveChatMessageDeletedDetailsSchema>

export const LiveChatMessageRetractedDetailsSchema = Type.Object(
  { retractedMessageId: Type.Optional(Type.String()) },
  { ref: 'LiveChatMessageRetractedDetails' },
)

export type LiveChatMessageRetractedDetails = Static<typeof LiveChatMessageRetractedDetailsSchema>

export const LiveChatNewSponsorDetailsSchema = Type.Object(
  {
    isUpgrade: Type.Optional(
      Type.Boolean({
        description:
          'If the viewer just had upgraded from a lower level. For viewers that were not members at the time of purchase, this field is false.',
      }),
    ),
    memberLevelName: Type.Optional(
      Type.String({
        description:
          "The name of the Level that the viewer just had joined. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      }),
    ),
  },
  { ref: 'LiveChatNewSponsorDetails' },
)

export type LiveChatNewSponsorDetails = Static<typeof LiveChatNewSponsorDetailsSchema>

export const LiveChatPollDetailsPollMetadataPollOptionSchema = Type.Object(
  { optionText: Type.Optional(Type.String()), tally: Type.Optional(Type.String()) },
  { ref: 'LiveChatPollDetailsPollMetadataPollOption' },
)

export type LiveChatPollDetailsPollMetadataPollOption = Static<
  typeof LiveChatPollDetailsPollMetadataPollOptionSchema
>

export const LiveChatPollDetailsPollMetadataSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(LiveChatPollDetailsPollMetadataPollOptionSchema, {
        description: 'The options will be returned in the order that is displayed in 1P',
      }),
    ),
    questionText: Type.Optional(Type.String()),
  },
  { ref: 'LiveChatPollDetailsPollMetadata' },
)

export type LiveChatPollDetailsPollMetadata = Static<typeof LiveChatPollDetailsPollMetadataSchema>

export const LiveChatPollDetailsSchema = Type.Object(
  {
    metadata: Type.Optional(LiveChatPollDetailsPollMetadataSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('unknown'), Type.Literal('active'), Type.Literal('closed')]),
    ),
  },
  { ref: 'LiveChatPollDetails' },
)

export type LiveChatPollDetails = Static<typeof LiveChatPollDetailsSchema>

export const LiveChatSuperChatDetailsSchema = Type.Object(
  {
    amountDisplayString: Type.Optional(
      Type.String({
        description: 'A rendered string that displays the fund amount and currency to the user.',
      }),
    ),
    amountMicros: Type.Optional(
      Type.String({
        description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency in which the purchase was made.' }),
    ),
    tier: Type.Optional(
      Type.Integer({
        description:
          'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
      }),
    ),
    userComment: Type.Optional(
      Type.String({ description: 'The comment added by the user to this Super Chat event.' }),
    ),
  },
  { ref: 'LiveChatSuperChatDetails' },
)

export type LiveChatSuperChatDetails = Static<typeof LiveChatSuperChatDetailsSchema>

export const SuperStickerMetadataSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description:
          'Internationalized alt text that describes the sticker image and any animation associated with it.',
      }),
    ),
    altTextLanguage: Type.Optional(
      Type.String({
        description: 'Specifies the localization language in which the alt text is returned.',
      }),
    ),
    stickerId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the Super Sticker. This is a shorter form of the alt_text that includes pack name and a recognizable characteristic of the sticker.',
      }),
    ),
  },
  { ref: 'SuperStickerMetadata' },
)

export type SuperStickerMetadata = Static<typeof SuperStickerMetadataSchema>

export const LiveChatSuperStickerDetailsSchema = Type.Object(
  {
    amountDisplayString: Type.Optional(
      Type.String({
        description: 'A rendered string that displays the fund amount and currency to the user.',
      }),
    ),
    amountMicros: Type.Optional(
      Type.String({
        description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency in which the purchase was made.' }),
    ),
    superStickerMetadata: Type.Optional(SuperStickerMetadataSchema),
    tier: Type.Optional(
      Type.Integer({
        description:
          'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
      }),
    ),
  },
  { ref: 'LiveChatSuperStickerDetails' },
)

export type LiveChatSuperStickerDetails = Static<typeof LiveChatSuperStickerDetailsSchema>

export const LiveChatTextMessageDetailsSchema = Type.Object(
  { messageText: Type.Optional(Type.String({ description: "The user's message." })) },
  { ref: 'LiveChatTextMessageDetails' },
)

export type LiveChatTextMessageDetails = Static<typeof LiveChatTextMessageDetailsSchema>

export const LiveChatUserBannedMessageDetailsSchema = Type.Object(
  {
    banDurationSeconds: Type.Optional(
      Type.String({
        description:
          'The duration of the ban. This property is only present if the banType is temporary.',
      }),
    ),
    banType: Type.Optional(
      Type.Union([Type.Literal('permanent'), Type.Literal('temporary')], {
        description: 'The type of ban.',
      }),
    ),
    bannedUserDetails: Type.Optional(ChannelProfileDetailsSchema),
  },
  { ref: 'LiveChatUserBannedMessageDetails' },
)

export type LiveChatUserBannedMessageDetails = Static<typeof LiveChatUserBannedMessageDetailsSchema>

export const LiveChatMessageSnippetSchema = Type.Object(
  {
    authorChannelId: Type.Optional(
      Type.String({
        description:
          'The ID of the user that authored this message, this field is not always filled. textMessageEvent - the user that wrote the message fanFundingEvent - the user that funded the broadcast newSponsorEvent - the user that just became a sponsor memberMilestoneChatEvent - the member that sent the message membershipGiftingEvent - the user that made the purchase giftMembershipReceivedEvent - the user that received the gift membership messageDeletedEvent - the moderator that took the action messageRetractedEvent - the author that retracted their message userBannedEvent - the moderator that took the action superChatEvent - the user that made the purchase superStickerEvent - the user that made the purchase pollEvent - the user that created the poll',
      }),
    ),
    displayMessage: Type.Optional(
      Type.String({
        description:
          'Contains a string that can be displayed to the user. If this field is not present the message is silent, at the moment only messages of type TOMBSTONE and CHAT_ENDED_EVENT are silent.',
      }),
    ),
    fanFundingEventDetails: Type.Optional(LiveChatFanFundingEventDetailsSchema),
    giftMembershipReceivedDetails: Type.Optional(LiveChatGiftMembershipReceivedDetailsSchema),
    hasDisplayContent: Type.Optional(
      Type.Boolean({
        description: 'Whether the message has display content that should be displayed to users.',
      }),
    ),
    liveChatId: Type.Optional(Type.String()),
    memberMilestoneChatDetails: Type.Optional(LiveChatMemberMilestoneChatDetailsSchema),
    membershipGiftingDetails: Type.Optional(LiveChatMembershipGiftingDetailsSchema),
    messageDeletedDetails: Type.Optional(LiveChatMessageDeletedDetailsSchema),
    messageRetractedDetails: Type.Optional(LiveChatMessageRetractedDetailsSchema),
    newSponsorDetails: Type.Optional(LiveChatNewSponsorDetailsSchema),
    pollDetails: Type.Optional(LiveChatPollDetailsSchema),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the message was orignally published.',
      }),
    ),
    superChatDetails: Type.Optional(LiveChatSuperChatDetailsSchema),
    superStickerDetails: Type.Optional(LiveChatSuperStickerDetailsSchema),
    textMessageDetails: Type.Optional(LiveChatTextMessageDetailsSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('invalidType'),
          Type.Literal('textMessageEvent'),
          Type.Literal('tombstone'),
          Type.Literal('fanFundingEvent'),
          Type.Literal('chatEndedEvent'),
          Type.Literal('sponsorOnlyModeStartedEvent'),
          Type.Literal('sponsorOnlyModeEndedEvent'),
          Type.Literal('newSponsorEvent'),
          Type.Literal('memberMilestoneChatEvent'),
          Type.Literal('membershipGiftingEvent'),
          Type.Literal('giftMembershipReceivedEvent'),
          Type.Literal('messageDeletedEvent'),
          Type.Literal('messageRetractedEvent'),
          Type.Literal('userBannedEvent'),
          Type.Literal('superChatEvent'),
          Type.Literal('superStickerEvent'),
          Type.Literal('pollEvent'),
        ],
        {
          description:
            'The type of message, this will always be present, it determines the contents of the message as well as which fields will be present.',
        },
      ),
    ),
    userBannedDetails: Type.Optional(LiveChatUserBannedMessageDetailsSchema),
  },
  { ref: 'LiveChatMessageSnippet', description: 'Next ID: 34' },
)

export type LiveChatMessageSnippet = Static<typeof LiveChatMessageSnippetSchema>

export const LiveChatMessageSchema = Type.Object(
  {
    authorDetails: Type.Optional(LiveChatMessageAuthorDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube assigns to uniquely identify the message.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
        default: 'youtube#liveChatMessage',
      }),
    ),
    snippet: Type.Optional(LiveChatMessageSnippetSchema),
  },
  {
    ref: 'LiveChatMessage',
    description: 'A *liveChatMessage* resource represents a chat message in a YouTube Live Chat.',
  },
)

export type LiveChatMessage = Static<typeof LiveChatMessageSchema>

export const LiveChatMessageListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(Type.Array(LiveChatMessageSchema)),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessageListResponse".',
        default: 'youtube#liveChatMessageListResponse',
      }),
    ),
    nextPageToken: Type.Optional(Type.String()),
    offlineAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the underlying stream went offline.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    pollingIntervalMillis: Type.Optional(
      Type.Integer({
        description: 'The amount of time the client should wait before polling again.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'LiveChatMessageListResponse' },
)

export type LiveChatMessageListResponse = Static<typeof LiveChatMessageListResponseSchema>

export const LiveChatModeratorSnippetSchema = Type.Object(
  {
    liveChatId: Type.Optional(
      Type.String({ description: 'The ID of the live chat this moderator can act on.' }),
    ),
    moderatorDetails: Type.Optional(ChannelProfileDetailsSchema),
  },
  { ref: 'LiveChatModeratorSnippet' },
)

export type LiveChatModeratorSnippet = Static<typeof LiveChatModeratorSnippetSchema>

export const LiveChatModeratorSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube assigns to uniquely identify the moderator.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
        default: 'youtube#liveChatModerator',
      }),
    ),
    snippet: Type.Optional(LiveChatModeratorSnippetSchema),
  },
  {
    ref: 'LiveChatModerator',
    description:
      'A *liveChatModerator* resource represents a moderator for a YouTube live chat. A chat moderator has the ability to ban/unban users from a chat, remove message, etc.',
  },
)

export type LiveChatModerator = Static<typeof LiveChatModeratorSchema>

export const LiveChatModeratorListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(LiveChatModeratorSchema, {
        description: 'A list of moderators that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModeratorListResponse".',
        default: 'youtube#liveChatModeratorListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'LiveChatModeratorListResponse' },
)

export type LiveChatModeratorListResponse = Static<typeof LiveChatModeratorListResponseSchema>

export const LiveStreamContentDetailsSchema = Type.Object(
  {
    closedCaptionsIngestionUrl: Type.Optional(
      Type.String({
        description: 'The ingestion URL where the closed captions of this stream are sent.',
      }),
    ),
    isReusable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. If you set this value to false, then the stream will not be reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: - A non-reusable stream can only be bound to one broadcast. - A non-reusable stream might be deleted by an automated process after the broadcast ends. - The liveStreams.list method does not list non-reusable streams if you call the method and set the mine parameter to true. The only way to use that method to retrieve the resource for a non-reusable stream is to use the id parameter to identify the stream. ',
      }),
    ),
  },
  { ref: 'LiveStreamContentDetails', description: 'Detailed settings of a stream.' },
)

export type LiveStreamContentDetails = Static<typeof LiveStreamContentDetailsSchema>

export const LiveStreamSnippetSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The stream's description. The value cannot be longer than 10000 characters.",
      }),
    ),
    isDefaultStream: Type.Optional(Type.Boolean()),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the stream was created.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: "The stream's title. The value must be between 1 and 128 characters long.",
      }),
    ),
  },
  { ref: 'LiveStreamSnippet' },
)

export type LiveStreamSnippet = Static<typeof LiveStreamSnippetSchema>

export const LiveStreamConfigurationIssueSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The long-form description of the issue and how to resolve it.' }),
    ),
    reason: Type.Optional(Type.String({ description: 'The short-form reason for this issue.' })),
    severity: Type.Optional(
      Type.Union([Type.Literal('info'), Type.Literal('warning'), Type.Literal('error')], {
        description: 'How severe this issue is to the stream.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('gopSizeOver'),
          Type.Literal('gopSizeLong'),
          Type.Literal('gopSizeShort'),
          Type.Literal('openGop'),
          Type.Literal('badContainer'),
          Type.Literal('audioBitrateHigh'),
          Type.Literal('audioBitrateLow'),
          Type.Literal('audioSampleRate'),
          Type.Literal('bitrateHigh'),
          Type.Literal('bitrateLow'),
          Type.Literal('audioCodec'),
          Type.Literal('videoCodec'),
          Type.Literal('noAudioStream'),
          Type.Literal('noVideoStream'),
          Type.Literal('multipleVideoStreams'),
          Type.Literal('multipleAudioStreams'),
          Type.Literal('audioTooManyChannels'),
          Type.Literal('interlacedVideo'),
          Type.Literal('frameRateHigh'),
          Type.Literal('resolutionMismatch'),
          Type.Literal('videoCodecMismatch'),
          Type.Literal('videoInterlaceMismatch'),
          Type.Literal('videoProfileMismatch'),
          Type.Literal('videoBitrateMismatch'),
          Type.Literal('framerateMismatch'),
          Type.Literal('gopMismatch'),
          Type.Literal('audioSampleRateMismatch'),
          Type.Literal('audioStereoMismatch'),
          Type.Literal('audioCodecMismatch'),
          Type.Literal('audioBitrateMismatch'),
          Type.Literal('videoResolutionSuboptimal'),
          Type.Literal('videoResolutionUnsupported'),
          Type.Literal('videoIngestionStarved'),
          Type.Literal('videoIngestionFasterThanRealtime'),
        ],
        { description: 'The kind of error happening.' },
      ),
    ),
  },
  { ref: 'LiveStreamConfigurationIssue' },
)

export type LiveStreamConfigurationIssue = Static<typeof LiveStreamConfigurationIssueSchema>

export const LiveStreamHealthStatusSchema = Type.Object(
  {
    configurationIssues: Type.Optional(
      Type.Array(LiveStreamConfigurationIssueSchema, {
        description: 'The configurations issues on this stream',
      }),
    ),
    lastUpdateTimeSeconds: Type.Optional(
      Type.String({ description: 'The last time this status was updated (in seconds)' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('good'),
          Type.Literal('ok'),
          Type.Literal('bad'),
          Type.Literal('noData'),
          Type.Literal('revoked'),
        ],
        { description: 'The status code of this stream' },
      ),
    ),
  },
  { ref: 'LiveStreamHealthStatus' },
)

export type LiveStreamHealthStatus = Static<typeof LiveStreamHealthStatusSchema>

export const LiveStreamStatusSchema = Type.Object(
  {
    healthStatus: Type.Optional(LiveStreamHealthStatusSchema),
    streamStatus: Type.Optional(
      Type.Union([
        Type.Literal('created'),
        Type.Literal('ready'),
        Type.Literal('active'),
        Type.Literal('inactive'),
        Type.Literal('error'),
      ]),
    ),
  },
  { ref: 'LiveStreamStatus', description: 'Brief description of the live stream status.' },
)

export type LiveStreamStatus = Static<typeof LiveStreamStatusSchema>

export const LiveStreamSchema = Type.Object(
  {
    cdn: Type.Optional(CdnSettingsSchema),
    contentDetails: Type.Optional(LiveStreamContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube assigns to uniquely identify the stream.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
        default: 'youtube#liveStream',
      }),
    ),
    snippet: Type.Optional(LiveStreamSnippetSchema),
    status: Type.Optional(LiveStreamStatusSchema),
  },
  { ref: 'LiveStream', description: 'A live stream describes a live ingestion point.' },
)

export type LiveStream = Static<typeof LiveStreamSchema>

export const LiveStreamListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(LiveStreamSchema, {
        description: 'A list of live streams that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStreamListResponse".',
        default: 'youtube#liveStreamListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'LiveStreamListResponse' },
)

export type LiveStreamListResponse = Static<typeof LiveStreamListResponseSchema>

export const MembershipsDurationSchema = Type.Object(
  {
    memberSince: Type.Optional(
      Type.String({
        description:
          'The date and time when the user became a continuous member across all levels.',
      }),
    ),
    memberTotalDurationMonths: Type.Optional(
      Type.Integer({
        description:
          'The cumulative time the user has been a member across all levels in complete months (the time is rounded down to the nearest integer).',
      }),
    ),
  },
  { ref: 'MembershipsDuration' },
)

export type MembershipsDuration = Static<typeof MembershipsDurationSchema>

export const MembershipsDurationAtLevelSchema = Type.Object(
  {
    level: Type.Optional(Type.String({ description: 'Pricing level ID.' })),
    memberSince: Type.Optional(
      Type.String({
        description:
          'The date and time when the user became a continuous member for the given level.',
      }),
    ),
    memberTotalDurationMonths: Type.Optional(
      Type.Integer({
        description:
          'The cumulative time the user has been a member for the given level in complete months (the time is rounded down to the nearest integer).',
      }),
    ),
  },
  { ref: 'MembershipsDurationAtLevel' },
)

export type MembershipsDurationAtLevel = Static<typeof MembershipsDurationAtLevelSchema>

export const MembershipsDetailsSchema = Type.Object(
  {
    accessibleLevels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Ids of all levels that the user has access to. This includes the currently active level and all other levels that are included because of a higher purchase.',
      }),
    ),
    highestAccessibleLevel: Type.Optional(
      Type.String({
        description: 'Id of the highest level that the user has access to at the moment.',
      }),
    ),
    highestAccessibleLevelDisplayName: Type.Optional(
      Type.String({
        description:
          'Display name for the highest level that the user has access to at the moment.',
      }),
    ),
    membershipsDuration: Type.Optional(MembershipsDurationSchema),
    membershipsDurationAtLevels: Type.Optional(
      Type.Array(MembershipsDurationAtLevelSchema, {
        description: 'Data about memberships duration on particular pricing levels.',
      }),
    ),
  },
  { ref: 'MembershipsDetails' },
)

export type MembershipsDetails = Static<typeof MembershipsDetailsSchema>

export const MemberSnippetSchema = Type.Object(
  {
    creatorChannelId: Type.Optional(
      Type.String({ description: "The id of the channel that's offering memberships." }),
    ),
    memberDetails: Type.Optional(ChannelProfileDetailsSchema),
    membershipsDetails: Type.Optional(MembershipsDetailsSchema),
  },
  { ref: 'MemberSnippet' },
)

export type MemberSnippet = Static<typeof MemberSnippetSchema>

export const MemberSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#member".',
        default: 'youtube#member',
      }),
    ),
    snippet: Type.Optional(MemberSnippetSchema),
  },
  {
    ref: 'Member',
    description:
      'A *member* resource represents a member for a YouTube channel. A member provides recurring monetary support to a creator and receives special benefits.',
  },
)

export type Member = Static<typeof MemberSchema>

export const MemberListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(MemberSchema, {
        description: 'A list of members that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#memberListResponse".',
        default: 'youtube#memberListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'MemberListResponse' },
)

export type MemberListResponse = Static<typeof MemberListResponseSchema>

export const MembershipsLevelSnippetSchema = Type.Object(
  {
    creatorChannelId: Type.Optional(
      Type.String({ description: "The id of the channel that's offering channel memberships." }),
    ),
    levelDetails: Type.Optional(LevelDetailsSchema),
  },
  { ref: 'MembershipsLevelSnippet' },
)

export type MembershipsLevelSnippet = Static<typeof MembershipsLevelSnippetSchema>

export const MembershipsLevelSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube assigns to uniquely identify the memberships level.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
        default: 'youtube#membershipsLevel',
      }),
    ),
    snippet: Type.Optional(MembershipsLevelSnippetSchema),
  },
  {
    ref: 'MembershipsLevel',
    description:
      'A *membershipsLevel* resource represents an offer made by YouTube creators for their fans. Users can become members of the channel by joining one of the available levels. They will provide recurring monetary support and receives special benefits.',
  },
)

export type MembershipsLevel = Static<typeof MembershipsLevelSchema>

export const MembershipsLevelListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(MembershipsLevelSchema, {
        description: 'A list of pricing levels offered by a creator to the fans.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
        default: 'youtube#membershipsLevelListResponse',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'MembershipsLevelListResponse' },
)

export type MembershipsLevelListResponse = Static<typeof MembershipsLevelListResponseSchema>

export const PlaylistContentDetailsSchema = Type.Object(
  {
    itemCount: Type.Optional(
      Type.Integer({ description: 'The number of videos in the playlist.' }),
    ),
  },
  { ref: 'PlaylistContentDetails' },
)

export type PlaylistContentDetails = Static<typeof PlaylistContentDetailsSchema>

export const PlaylistLocalizationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: "The localized strings for playlist's description." }),
    ),
    title: Type.Optional(
      Type.String({ description: "The localized strings for playlist's title." }),
    ),
  },
  { ref: 'PlaylistLocalization', description: 'Playlist localization setting' },
)

export type PlaylistLocalization = Static<typeof PlaylistLocalizationSchema>

export const PlaylistPlayerSchema = Type.Object(
  {
    embedHtml: Type.Optional(
      Type.String({
        description: 'An <iframe> tag that embeds a player that will play the playlist.',
      }),
    ),
  },
  { ref: 'PlaylistPlayer' },
)

export type PlaylistPlayer = Static<typeof PlaylistPlayerSchema>

export const PlaylistSnippetSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that published the playlist.',
      }),
    ),
    channelTitle: Type.Optional(
      Type.String({ description: 'The channel title of the channel that the video belongs to.' }),
    ),
    defaultLanguage: Type.Optional(
      Type.String({ description: "The language of the playlist's default title and description." }),
    ),
    description: Type.Optional(Type.String({ description: "The playlist's description." })),
    localized: Type.Optional(PlaylistLocalizationSchema),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the playlist was created.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Keyword tags associated with the playlist.',
        deprecated: true,
      }),
    ),
    thumbnailVideoId: Type.Optional(
      Type.String({
        description:
          'Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.',
      }),
    ),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(Type.String({ description: "The playlist's title." })),
  },
  {
    ref: 'PlaylistSnippet',
    description: 'Basic details about a playlist, including title, description and thumbnails.',
  },
)

export type PlaylistSnippet = Static<typeof PlaylistSnippetSchema>

export const PlaylistStatusSchema = Type.Object(
  {
    privacyStatus: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')], {
        description: "The playlist's privacy status.",
      }),
    ),
  },
  { ref: 'PlaylistStatus' },
)

export type PlaylistStatus = Static<typeof PlaylistStatusSchema>

export const PlaylistSchema = Type.Object(
  {
    contentDetails: Type.Optional(PlaylistContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube uses to uniquely identify the playlist.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
        default: 'youtube#playlist',
      }),
    ),
    localizations: Type.Optional(
      Type.Record(Type.String(), PlaylistLocalizationSchema, {
        description: 'Localizations for different languages',
      }),
    ),
    player: Type.Optional(PlaylistPlayerSchema),
    snippet: Type.Optional(PlaylistSnippetSchema),
    status: Type.Optional(PlaylistStatusSchema),
  },
  {
    ref: 'Playlist',
    description:
      "A *playlist* resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. A playlist can contain up to 200 videos, and YouTube does not limit the number of playlists that each user creates. By default, playlists are publicly visible to other users, but playlists can be public or private. YouTube also uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods.",
  },
)

export type Playlist = Static<typeof PlaylistSchema>

export const PlaylistImageSnippetSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ description: 'The image height.' })),
    playlistId: Type.Optional(
      Type.String({
        description: 'The Playlist ID of the playlist this image is associated with.',
      }),
    ),
    type: Type.Optional(Type.Literal('hero', { description: 'The image type.' })),
    width: Type.Optional(Type.Integer({ description: 'The image width.' })),
  },
  {
    ref: 'PlaylistImageSnippet',
    description:
      "A *playlistImage* resource identifies another resource, such as a image, that is associated with a playlist. In addition, the playlistImage resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistImages.list method to retrieve image data for any of those playlists. You can also add or remove images from those lists by calling the playlistImages.insert and playlistImages.delete methods.",
  },
)

export type PlaylistImageSnippet = Static<typeof PlaylistImageSnippetSchema>

export const PlaylistImageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Identifies this resource (playlist id and image type).' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
        default: 'youtube#playlistImage',
      }),
    ),
    snippet: Type.Optional(PlaylistImageSnippetSchema),
  },
  { ref: 'PlaylistImage' },
)

export type PlaylistImage = Static<typeof PlaylistImageSchema>

export const PlaylistImageListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(PlaylistImageSchema)),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImageListResponse".',
        default: 'youtube#playlistImageListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
  },
  { ref: 'PlaylistImageListResponse' },
)

export type PlaylistImageListResponse = Static<typeof PlaylistImageListResponseSchema>

export const PlaylistItemContentDetailsSchema = Type.Object(
  {
    endAt: Type.Optional(
      Type.String({
        description:
          'The time, measured in seconds from the start of the video, when the video should stop playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) By default, assume that the video.endTime is the end of the video.',
        deprecated: true,
      }),
    ),
    note: Type.Optional(Type.String({ description: 'A user-generated note for this item.' })),
    startAt: Type.Optional(
      Type.String({
        description:
          'The time, measured in seconds from the start of the video, when the video should start playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) The default value is 0.',
        deprecated: true,
      }),
    ),
    videoId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify a video. To retrieve the video resource, set the id query parameter to this value in your API request.',
      }),
    ),
    videoPublishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the video was published to YouTube.',
      }),
    ),
  },
  { ref: 'PlaylistItemContentDetails' },
)

export type PlaylistItemContentDetails = Static<typeof PlaylistItemContentDetailsSchema>

export const PlaylistItemSnippetSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the user that added the item to the playlist.',
      }),
    ),
    channelTitle: Type.Optional(
      Type.String({
        description: 'Channel title for the channel that the playlist item belongs to.',
      }),
    ),
    description: Type.Optional(Type.String({ description: "The item's description." })),
    playlistId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify thGe playlist that the playlist item is in.',
      }),
    ),
    position: Type.Optional(
      Type.Integer({
        description:
          'The order in which the item appears in the playlist. The value uses a zero-based index, so the first item has a position of 0, the second item has a position of 1, and so forth.',
      }),
    ),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the item was added to the playlist.',
      }),
    ),
    resourceId: Type.Optional(ResourceIdSchema),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(Type.String({ description: "The item's title." })),
    videoOwnerChannelId: Type.Optional(
      Type.String({ description: 'Channel id for the channel this video belongs to.' }),
    ),
    videoOwnerChannelTitle: Type.Optional(
      Type.String({ description: 'Channel title for the channel this video belongs to.' }),
    ),
  },
  {
    ref: 'PlaylistItemSnippet',
    description:
      'Basic details about a playlist, including title, description and thumbnails. Basic details of a YouTube Playlist item provided by the author. Next ID: 15',
  },
)

export type PlaylistItemSnippet = Static<typeof PlaylistItemSnippetSchema>

export const PlaylistItemStatusSchema = Type.Object(
  {
    privacyStatus: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')], {
        description: "This resource's privacy status.",
      }),
    ),
  },
  {
    ref: 'PlaylistItemStatus',
    description: "Information about the playlist item's privacy status.",
  },
)

export type PlaylistItemStatus = Static<typeof PlaylistItemStatusSchema>

export const PlaylistItemSchema = Type.Object(
  {
    contentDetails: Type.Optional(PlaylistItemContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the playlist item.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
        default: 'youtube#playlistItem',
      }),
    ),
    snippet: Type.Optional(PlaylistItemSnippetSchema),
    status: Type.Optional(PlaylistItemStatusSchema),
  },
  {
    ref: 'PlaylistItem',
    description:
      "A *playlistItem* resource identifies another resource, such as a video, that is included in a playlist. In addition, the playlistItem resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods. For example, if a user gives a positive rating to a video, you would insert that video into the liked videos playlist for that user's channel.",
  },
)

export type PlaylistItem = Static<typeof PlaylistItemSchema>

export const PlaylistItemListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String()),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
      }),
    ),
    items: Type.Optional(
      Type.Array(PlaylistItemSchema, {
        description: 'A list of playlist items that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItemListResponse". Etag of this resource.',
        default: 'youtube#playlistItemListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(Type.String({ description: 'The visitorId identifies the visitor.' })),
  },
  { ref: 'PlaylistItemListResponse' },
)

export type PlaylistItemListResponse = Static<typeof PlaylistItemListResponseSchema>

export const PlaylistListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(PlaylistSchema, {
        description: 'A list of playlists that match the request criteria',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistListResponse".',
        default: 'youtube#playlistListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'PlaylistListResponse' },
)

export type PlaylistListResponse = Static<typeof PlaylistListResponseSchema>

export const SearchResultSnippetSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description:
          'The value that YouTube uses to uniquely identify the channel that published the resource that the search result identifies.',
      }),
    ),
    channelTitle: Type.Optional(
      Type.String({
        description:
          'The title of the channel that published the resource that the search result identifies.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the search result.' })),
    liveBroadcastContent: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('upcoming'),
          Type.Literal('live'),
          Type.Literal('completed'),
        ],
        {
          description:
            'It indicates if the resource (video or channel) has upcoming/active live broadcast content. Or it\'s "none" if there is not any upcoming/active live broadcasts.',
        },
      ),
    ),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The creation date and time of the resource that the search result identifies.',
      }),
    ),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(Type.String({ description: 'The title of the search result.' })),
  },
  {
    ref: 'SearchResultSnippet',
    description:
      'Basic details about a search result, including title, description and thumbnails of the item referenced by the search result.',
  },
)

export type SearchResultSnippet = Static<typeof SearchResultSnippetSchema>

export const SearchResultSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(ResourceIdSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#searchResult".',
        default: 'youtube#searchResult',
      }),
    ),
    snippet: Type.Optional(SearchResultSnippetSchema),
  },
  {
    ref: 'SearchResult',
    description:
      'A search result contains information about a YouTube video, channel, or playlist that matches the search parameters specified in an API request. While a search result points to a uniquely identifiable resource, like a video, it does not have its own persistent data.',
  },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const SearchListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
      }),
    ),
    items: Type.Optional(
      Type.Array(SearchResultSchema, {
        description: 'Pagination information for token pagination.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#searchListResponse".',
        default: 'youtube#searchListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    regionCode: Type.Optional(Type.String()),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(Type.String({ description: 'The visitorId identifies the visitor.' })),
  },
  { ref: 'SearchListResponse' },
)

export type SearchListResponse = Static<typeof SearchListResponseSchema>

export const SubscriptionContentDetailsSchema = Type.Object(
  {
    activityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('subscriptionActivityTypeUnspecified'),
          Type.Literal('all'),
          Type.Literal('uploads'),
        ],
        {
          description: 'The type of activity this subscription is for (only uploads, everything).',
        },
      ),
    ),
    newItemCount: Type.Optional(
      Type.Integer({
        description: 'The number of new items in the subscription since its content was last read.',
      }),
    ),
    totalItemCount: Type.Optional(
      Type.Integer({
        description: 'The approximate number of items that the subscription points to.',
      }),
    ),
  },
  {
    ref: 'SubscriptionContentDetails',
    description: 'Details about the content to witch a subscription refers.',
  },
)

export type SubscriptionContentDetails = Static<typeof SubscriptionContentDetailsSchema>

export const SubscriptionSnippetSchema = Type.Object(
  {
    channelId: Type.Optional(
      Type.String({
        description: "The ID that YouTube uses to uniquely identify the subscriber's channel.",
      }),
    ),
    channelTitle: Type.Optional(
      Type.String({
        description: 'Channel title for the channel that the subscription belongs to.',
      }),
    ),
    description: Type.Optional(Type.String({ description: "The subscription's details." })),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the subscription was created.',
      }),
    ),
    resourceId: Type.Optional(ResourceIdSchema),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(Type.String({ description: "The subscription's title." })),
  },
  {
    ref: 'SubscriptionSnippet',
    description:
      'Basic details about a subscription, including title, description and thumbnails of the subscribed item.',
  },
)

export type SubscriptionSnippet = Static<typeof SubscriptionSnippetSchema>

export const SubscriptionSubscriberSnippetSchema = Type.Object(
  {
    channelId: Type.Optional(Type.String({ description: 'The channel ID of the subscriber.' })),
    description: Type.Optional(Type.String({ description: 'The description of the subscriber.' })),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(Type.String({ description: 'The title of the subscriber.' })),
  },
  {
    ref: 'SubscriptionSubscriberSnippet',
    description:
      "Basic details about a subscription's subscriber including title, description, channel ID and thumbnails.",
  },
)

export type SubscriptionSubscriberSnippet = Static<typeof SubscriptionSubscriberSnippetSchema>

export const SubscriptionSchema = Type.Object(
  {
    contentDetails: Type.Optional(SubscriptionContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the subscription.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
        default: 'youtube#subscription',
      }),
    ),
    snippet: Type.Optional(SubscriptionSnippetSchema),
    subscriberSnippet: Type.Optional(SubscriptionSubscriberSnippetSchema),
  },
  {
    ref: 'Subscription',
    description:
      'A *subscription* resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.',
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(SubscriptionSchema, {
        description: 'A list of subscriptions that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#subscriptionListResponse".',
        default: 'youtube#subscriptionListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'SubscriptionListResponse' },
)

export type SubscriptionListResponse = Static<typeof SubscriptionListResponseSchema>

export const SuperChatEventSnippetSchema = Type.Object(
  {
    amountMicros: Type.Optional(
      Type.String({
        description:
          'The purchase amount, in micros of the purchase currency. e.g., 1 is represented as 1000000.',
      }),
    ),
    channelId: Type.Optional(Type.String({ description: 'Channel id where the event occurred.' })),
    commentText: Type.Optional(
      Type.String({ description: 'The text contents of the comment left by the user.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the event occurred.',
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency in which the purchase was made. ISO 4217.' }),
    ),
    displayString: Type.Optional(
      Type.String({
        description:
          'A rendered string that displays the purchase amount and currency (e.g., "$1.00"). The string is rendered for the given language.',
      }),
    ),
    isSuperStickerEvent: Type.Optional(
      Type.Boolean({ description: 'True if this event is a Super Sticker event.' }),
    ),
    messageType: Type.Optional(
      Type.Integer({
        description:
          'The tier for the paid message, which is based on the amount of money spent to purchase the message.',
      }),
    ),
    superStickerMetadata: Type.Optional(SuperStickerMetadataSchema),
    supporterDetails: Type.Optional(ChannelProfileDetailsSchema),
  },
  { ref: 'SuperChatEventSnippet' },
)

export type SuperChatEventSnippet = Static<typeof SuperChatEventSnippetSchema>

export const SuperChatEventSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube assigns to uniquely identify the Super Chat event.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEvent"`.',
        default: 'youtube#superChatEvent',
      }),
    ),
    snippet: Type.Optional(SuperChatEventSnippetSchema),
  },
  {
    ref: 'SuperChatEvent',
    description:
      'A `__superChatEvent__` resource represents a Super Chat purchase on a YouTube channel.',
  },
)

export type SuperChatEvent = Static<typeof SuperChatEventSchema>

export const SuperChatEventListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(SuperChatEventSchema, {
        description: 'A list of Super Chat purchases that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#superChatEventListResponse".',
        default: 'youtube#superChatEventListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'SuperChatEventListResponse' },
)

export type SuperChatEventListResponse = Static<typeof SuperChatEventListResponseSchema>

export const TestItemTestItemSnippetSchema = Type.Object({}, { ref: 'TestItemTestItemSnippet' })

export type TestItemTestItemSnippet = Static<typeof TestItemTestItemSnippetSchema>

export const TestItemSchema = Type.Object(
  {
    featuredPart: Type.Optional(Type.Boolean()),
    gaia: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    snippet: Type.Optional(TestItemTestItemSnippetSchema),
  },
  { ref: 'TestItem' },
)

export type TestItem = Static<typeof TestItemSchema>

export const ThirdPartyLinkSnippetSchema = Type.Object(
  {
    channelToStoreLink: Type.Optional(ChannelToStoreLinkDetailsSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('linkUnspecified'), Type.Literal('channelToStoreLink')], {
        description: 'Type of the link named after the entities that are being linked.',
      }),
    ),
  },
  {
    ref: 'ThirdPartyLinkSnippet',
    description:
      'Basic information about a third party account link, including its type and type-specific information.',
  },
)

export type ThirdPartyLinkSnippet = Static<typeof ThirdPartyLinkSnippetSchema>

export const ThirdPartyLinkStatusSchema = Type.Object(
  {
    linkStatus: Type.Optional(
      Type.Union([
        Type.Literal('unknown'),
        Type.Literal('failed'),
        Type.Literal('pending'),
        Type.Literal('linked'),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyLinkStatus',
    description:
      'The third-party link status object contains information about the status of the link.',
  },
)

export type ThirdPartyLinkStatus = Static<typeof ThirdPartyLinkStatusSchema>

export const ThirdPartyLinkSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
        default: 'youtube#thirdPartyLink',
      }),
    ),
    linkingToken: Type.Optional(
      Type.String({
        description:
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
      }),
    ),
    snippet: Type.Optional(ThirdPartyLinkSnippetSchema),
    status: Type.Optional(ThirdPartyLinkStatusSchema),
  },
  {
    ref: 'ThirdPartyLink',
    description:
      'A *third party account link* resource represents a link between a YouTube account or a channel and an account on a third-party service.',
  },
)

export type ThirdPartyLink = Static<typeof ThirdPartyLinkSchema>

export const ThirdPartyLinkListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    items: Type.Optional(Type.Array(ThirdPartyLinkSchema)),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLinkListResponse".',
        default: 'youtube#thirdPartyLinkListResponse',
      }),
    ),
  },
  { ref: 'ThirdPartyLinkListResponse' },
)

export type ThirdPartyLinkListResponse = Static<typeof ThirdPartyLinkListResponseSchema>

export const ThumbnailSetResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(ThumbnailDetailsSchema, { description: 'A list of thumbnails.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thumbnailSetResponse".',
        default: 'youtube#thumbnailSetResponse',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'ThumbnailSetResponse' },
)

export type ThumbnailSetResponse = Static<typeof ThumbnailSetResponseSchema>

export const VideoAgeGatingSchema = Type.Object(
  {
    alcoholContent: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.',
      }),
    ),
    restricted: Type.Optional(
      Type.Boolean({
        description:
          "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
      }),
    ),
    videoGameRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('anyone'),
          Type.Literal('m15Plus'),
          Type.Literal('m16Plus'),
          Type.Literal('m17Plus'),
        ],
        { description: 'Video game rating, if any.' },
      ),
    ),
  },
  { ref: 'VideoAgeGating' },
)

export type VideoAgeGating = Static<typeof VideoAgeGatingSchema>

export const VideoContentDetailsRegionRestrictionSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.',
      }),
    ),
    blocked: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.',
      }),
    ),
  },
  {
    ref: 'VideoContentDetailsRegionRestriction',
    description: 'DEPRECATED Region restriction of the video.',
  },
)

export type VideoContentDetailsRegionRestriction = Static<
  typeof VideoContentDetailsRegionRestrictionSchema
>

export const VideoContentDetailsSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'The value of captions indicates whether the video has captions or not.',
      }),
    ),
    contentRating: Type.Optional(ContentRatingSchema),
    countryRestriction: Type.Optional(AccessPolicySchema),
    definition: Type.Optional(
      Type.Union([Type.Literal('sd'), Type.Literal('hd')], {
        description:
          'The value of definition indicates whether the video is available in high definition or only in standard definition.',
      }),
    ),
    dimension: Type.Optional(
      Type.String({
        description:
          'The value of dimension indicates whether the video is available in 3D or in 2D.',
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description:
          'The length of the video. The tag value is an ISO 8601 duration in the format PT#M#S, in which the letters PT indicate that the value specifies a period of time, and the letters M and S refer to length in minutes and seconds, respectively. The # characters preceding the M and S letters are both integers that specify the number of minutes (or seconds) of the video. For example, a value of PT15M51S indicates that the video is 15 minutes and 51 seconds long.',
      }),
    ),
    hasCustomThumbnail: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.',
      }),
    ),
    licensedContent: Type.Optional(
      Type.Boolean({
        description:
          'The value of is_license_content indicates whether the video is licensed content.',
      }),
    ),
    projection: Type.Optional(
      Type.Union([Type.Literal('rectangular'), Type.Literal('360')], {
        description: 'Specifies the projection format of the video.',
      }),
    ),
    regionRestriction: Type.Optional(VideoContentDetailsRegionRestrictionSchema),
  },
  { ref: 'VideoContentDetails', description: 'Details about the content of a YouTube Video.' },
)

export type VideoContentDetails = Static<typeof VideoContentDetailsSchema>

export const VideoFileDetailsAudioStreamSchema = Type.Object(
  {
    bitrateBps: Type.Optional(
      Type.String({ description: "The audio stream's bitrate, in bits per second." }),
    ),
    channelCount: Type.Optional(
      Type.Integer({ description: 'The number of audio channels that the stream contains.' }),
    ),
    codec: Type.Optional(Type.String({ description: 'The audio codec that the stream uses.' })),
    vendor: Type.Optional(
      Type.String({
        description:
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
      }),
    ),
  },
  { ref: 'VideoFileDetailsAudioStream', description: 'Information about an audio stream.' },
)

export type VideoFileDetailsAudioStream = Static<typeof VideoFileDetailsAudioStreamSchema>

export const VideoFileDetailsVideoStreamSchema = Type.Object(
  {
    aspectRatio: Type.Optional(
      Type.Number({
        description:
          "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
      }),
    ),
    bitrateBps: Type.Optional(
      Type.String({ description: "The video stream's bitrate, in bits per second." }),
    ),
    codec: Type.Optional(Type.String({ description: 'The video codec that the stream uses.' })),
    frameRateFps: Type.Optional(
      Type.Number({ description: "The video stream's frame rate, in frames per second." }),
    ),
    heightPixels: Type.Optional(
      Type.Integer({ description: "The encoded video content's height in pixels." }),
    ),
    rotation: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('clockwise'),
          Type.Literal('upsideDown'),
          Type.Literal('counterClockwise'),
          Type.Literal('other'),
        ],
        {
          description:
            'The amount that YouTube needs to rotate the original source content to properly display the video.',
        },
      ),
    ),
    vendor: Type.Optional(
      Type.String({
        description:
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
      }),
    ),
    widthPixels: Type.Optional(
      Type.Integer({
        description:
          "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as width_pixels / height_pixels.",
      }),
    ),
  },
  { ref: 'VideoFileDetailsVideoStream', description: 'Information about a video stream.' },
)

export type VideoFileDetailsVideoStream = Static<typeof VideoFileDetailsVideoStreamSchema>

export const VideoFileDetailsSchema = Type.Object(
  {
    audioStreams: Type.Optional(
      Type.Array(VideoFileDetailsAudioStreamSchema, {
        description:
          'A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.',
      }),
    ),
    bitrateBps: Type.Optional(
      Type.String({
        description:
          "The uploaded video file's combined (video and audio) bitrate in bits per second.",
      }),
    ),
    container: Type.Optional(
      Type.String({ description: "The uploaded video file's container format." }),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'The date and time when the uploaded video file was created. The value is specified in ISO 8601 format. Currently, the following ISO 8601 formats are supported: - Date only: YYYY-MM-DD - Naive time: YYYY-MM-DDTHH:MM:SS - Time with timezone: YYYY-MM-DDTHH:MM:SS+HH:MM ',
      }),
    ),
    durationMs: Type.Optional(
      Type.String({ description: 'The length of the uploaded video in milliseconds.' }),
    ),
    fileName: Type.Optional(
      Type.String({
        description:
          "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
      }),
    ),
    fileSize: Type.Optional(
      Type.String({
        description:
          "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
      }),
    ),
    fileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('video'),
          Type.Literal('audio'),
          Type.Literal('image'),
          Type.Literal('archive'),
          Type.Literal('document'),
          Type.Literal('project'),
          Type.Literal('other'),
        ],
        {
          description:
            "The uploaded file's type as detected by YouTube's video processing engine. Currently, YouTube only processes video files, but this field is present whether a video file or another type of file was uploaded.",
        },
      ),
    ),
    videoStreams: Type.Optional(
      Type.Array(VideoFileDetailsVideoStreamSchema, {
        description:
          'A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.',
      }),
    ),
  },
  {
    ref: 'VideoFileDetails',
    description:
      'Describes original video file properties, including technical details about audio and video streams, but also metadata information like content length, digitization time, or geotagging information.',
  },
)

export type VideoFileDetails = Static<typeof VideoFileDetailsSchema>

export const VideoLiveStreamingDetailsSchema = Type.Object(
  {
    activeLiveChatId: Type.Optional(
      Type.String({
        description:
          'The ID of the currently active live chat attached to this video. This field is filled only if the video is a currently live broadcast that has live chat. Once the broadcast transitions to complete this field will be removed and the live chat closed down. For persistent broadcasts that live chat id will no longer be tied to this video but rather to the new video being displayed at the persistent page.',
      }),
    ),
    actualEndTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time that the broadcast actually ended. This value will not be available until the broadcast is over.',
      }),
    ),
    actualStartTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time that the broadcast actually started. This value will not be available until the broadcast begins.',
      }),
    ),
    concurrentViewers: Type.Optional(
      Type.String({
        description:
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
      }),
    ),
    scheduledEndTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to contiue indefinitely.',
      }),
    ),
    scheduledStartTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time that the broadcast is scheduled to begin.',
      }),
    ),
  },
  { ref: 'VideoLiveStreamingDetails', description: 'Details about the live streaming metadata.' },
)

export type VideoLiveStreamingDetails = Static<typeof VideoLiveStreamingDetailsSchema>

export const VideoLocalizationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: "Localized version of the video's description." }),
    ),
    title: Type.Optional(Type.String({ description: "Localized version of the video's title." })),
  },
  {
    ref: 'VideoLocalization',
    description: 'Localized versions of certain video properties (e.g. title).',
  },
)

export type VideoLocalization = Static<typeof VideoLocalizationSchema>

export const VideoMonetizationDetailsSchema = Type.Object(
  { access: Type.Optional(AccessPolicySchema) },
  {
    ref: 'VideoMonetizationDetails',
    description: 'Details about monetization of a YouTube Video.',
  },
)

export type VideoMonetizationDetails = Static<typeof VideoMonetizationDetailsSchema>

export const VideoPlayerSchema = Type.Object(
  {
    embedHeight: Type.Optional(Type.String()),
    embedHtml: Type.Optional(
      Type.String({
        description: 'An <iframe> tag that embeds a player that will play the video.',
      }),
    ),
    embedWidth: Type.Optional(Type.String({ description: 'The embed width' })),
  },
  { ref: 'VideoPlayer', description: 'Player to be used for a video playback.' },
)

export type VideoPlayer = Static<typeof VideoPlayerSchema>

export const VideoProcessingDetailsProcessingProgressSchema = Type.Object(
  {
    partsProcessed: Type.Optional(
      Type.String({
        description:
          'The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating: 100 * parts_processed / parts_total Note that since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, it is possible that the calculated progress could periodically decrease while YouTube processes a video.',
      }),
    ),
    partsTotal: Type.Optional(
      Type.String({
        description:
          'An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.',
      }),
    ),
    timeLeftMs: Type.Optional(
      Type.String({
        description:
          'An estimate of the amount of time, in millseconds, that YouTube needs to finish processing the video.',
      }),
    ),
  },
  {
    ref: 'VideoProcessingDetailsProcessingProgress',
    description: 'Video processing progress and completion time estimate.',
  },
)

export type VideoProcessingDetailsProcessingProgress = Static<
  typeof VideoProcessingDetailsProcessingProgressSchema
>

export const VideoProcessingDetailsSchema = Type.Object(
  {
    editorSuggestionsAvailability: Type.Optional(
      Type.String({
        description:
          'This value indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.',
      }),
    ),
    fileDetailsAvailability: Type.Optional(
      Type.String({
        description:
          "This value indicates whether file details are available for the uploaded video. You can retrieve a video's file details by requesting the fileDetails part in your videos.list() request.",
      }),
    ),
    processingFailureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('uploadFailed'),
          Type.Literal('transcodeFailed'),
          Type.Literal('streamingFailed'),
          Type.Literal('other'),
        ],
        {
          description:
            "The reason that YouTube failed to process the video. This property will only have a value if the processingStatus property's value is failed.",
        },
      ),
    ),
    processingIssuesAvailability: Type.Optional(
      Type.String({
        description:
          "This value indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the the video, warnings that explain video processing problems, or errors that cause video processing problems. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
      }),
    ),
    processingProgress: Type.Optional(VideoProcessingDetailsProcessingProgressSchema),
    processingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('processing'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('terminated'),
        ],
        {
          description:
            "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
        },
      ),
    ),
    tagSuggestionsAvailability: Type.Optional(
      Type.String({
        description:
          "This value indicates whether keyword (tag) suggestions are available for the video. Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
      }),
    ),
    thumbnailsAvailability: Type.Optional(
      Type.String({
        description:
          'This value indicates whether thumbnail images have been generated for the video.',
      }),
    ),
  },
  {
    ref: 'VideoProcessingDetails',
    description:
      'Describes processing status and progress and availability of some other Video resource parts.',
  },
)

export type VideoProcessingDetails = Static<typeof VideoProcessingDetailsSchema>

export const VideoProjectDetailsSchema = Type.Object(
  {},
  {
    ref: 'VideoProjectDetails',
    description:
      'DEPRECATED. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
  },
)

export type VideoProjectDetails = Static<typeof VideoProjectDetailsSchema>

export const VideoRecordingDetailsSchema = Type.Object(
  {
    location: Type.Optional(GeoPointSchema),
    locationDescription: Type.Optional(
      Type.String({
        description: 'The text description of the location where the video was recorded.',
      }),
    ),
    recordingDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the video was recorded.',
      }),
    ),
  },
  { ref: 'VideoRecordingDetails', description: 'Recording information associated with the video.' },
)

export type VideoRecordingDetails = Static<typeof VideoRecordingDetailsSchema>

export const VideoSnippetSchema = Type.Object(
  {
    categoryId: Type.Optional(
      Type.String({ description: 'The YouTube video category associated with the video.' }),
    ),
    channelId: Type.Optional(
      Type.String({
        description:
          'The ID that YouTube uses to uniquely identify the channel that the video was uploaded to.',
      }),
    ),
    channelTitle: Type.Optional(
      Type.String({ description: 'Channel title for the channel that the video belongs to.' }),
    ),
    defaultAudioLanguage: Type.Optional(
      Type.String({
        description:
          "The default_audio_language property specifies the language spoken in the video's default audio track.",
      }),
    ),
    defaultLanguage: Type.Optional(
      Type.String({ description: "The language of the videos's default snippet." }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The video's description. @mutable youtube.videos.insert youtube.videos.update",
      }),
    ),
    liveBroadcastContent: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('upcoming'),
          Type.Literal('live'),
          Type.Literal('completed'),
        ],
        {
          description:
            'Indicates if the video is an upcoming/active live broadcast. Or it\'s "none" if the video is not an upcoming/active live broadcast.',
        },
      ),
    ),
    localized: Type.Optional(VideoLocalizationSchema),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the video was uploaded.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of keyword tags associated with the video. Tags may contain spaces.',
      }),
    ),
    thumbnails: Type.Optional(ThumbnailDetailsSchema),
    title: Type.Optional(
      Type.String({
        description: "The video's title. @mutable youtube.videos.insert youtube.videos.update",
      }),
    ),
  },
  {
    ref: 'VideoSnippet',
    description:
      'Basic details about a video, including title, description, uploader, thumbnails and category.',
  },
)

export type VideoSnippet = Static<typeof VideoSnippetSchema>

export const VideoStatisticsSchema = Type.Object(
  {
    commentCount: Type.Optional(
      Type.String({ description: 'The number of comments for the video.' }),
    ),
    dislikeCount: Type.Optional(
      Type.String({
        description:
          'The number of users who have indicated that they disliked the video by giving it a negative rating.',
      }),
    ),
    favoriteCount: Type.Optional(
      Type.String({
        description: 'The number of users who currently have the video marked as a favorite video.',
        deprecated: true,
      }),
    ),
    likeCount: Type.Optional(
      Type.String({
        description:
          'The number of users who have indicated that they liked the video by giving it a positive rating.',
      }),
    ),
    viewCount: Type.Optional(
      Type.String({ description: 'The number of times the video has been viewed.' }),
    ),
  },
  {
    ref: 'VideoStatistics',
    description:
      'Statistics about the video, such as the number of times the video was viewed or liked.',
  },
)

export type VideoStatistics = Static<typeof VideoStatisticsSchema>

export const VideoStatusSchema = Type.Object(
  {
    embeddable: Type.Optional(
      Type.Boolean({
        description:
          'This value indicates if the video can be embedded on another website. @mutable youtube.videos.insert youtube.videos.update',
      }),
    ),
    failureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('conversion'),
          Type.Literal('invalidFile'),
          Type.Literal('emptyFile'),
          Type.Literal('tooSmall'),
          Type.Literal('codec'),
          Type.Literal('uploadAborted'),
        ],
        {
          description:
            'This value explains why a video failed to upload. This property is only present if the uploadStatus property indicates that the upload failed.',
        },
      ),
    ),
    license: Type.Optional(
      Type.Union([Type.Literal('youtube'), Type.Literal('creativeCommon')], {
        description: "The video's license. @mutable youtube.videos.insert youtube.videos.update",
      }),
    ),
    madeForKids: Type.Optional(Type.Boolean()),
    privacyStatus: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')], {
        description: "The video's privacy status.",
      }),
    ),
    publicStatsViewable: Type.Optional(
      Type.Boolean({
        description:
          'This value indicates if the extended video statistics on the watch page can be viewed by everyone. Note that the view count, likes, etc will still be visible if this is disabled. @mutable youtube.videos.insert youtube.videos.update',
      }),
    ),
    publishAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..',
      }),
    ),
    rejectionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('copyright'),
          Type.Literal('inappropriate'),
          Type.Literal('duplicate'),
          Type.Literal('termsOfUse'),
          Type.Literal('uploaderAccountSuspended'),
          Type.Literal('length'),
          Type.Literal('claim'),
          Type.Literal('uploaderAccountClosed'),
          Type.Literal('trademark'),
          Type.Literal('legal'),
        ],
        {
          description:
            'This value explains why YouTube rejected an uploaded video. This property is only present if the uploadStatus property indicates that the upload was rejected.',
        },
      ),
    ),
    selfDeclaredMadeForKids: Type.Optional(Type.Boolean()),
    uploadStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('uploaded'),
          Type.Literal('processed'),
          Type.Literal('failed'),
          Type.Literal('rejected'),
          Type.Literal('deleted'),
        ],
        { description: 'The status of the uploaded video.' },
      ),
    ),
  },
  {
    ref: 'VideoStatus',
    description: 'Basic details about a video category, such as its localized title. Next Id: 18',
  },
)

export type VideoStatus = Static<typeof VideoStatusSchema>

export const VideoSuggestionsTagSuggestionSchema = Type.Object(
  {
    categoryRestricts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of video categories for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.',
      }),
    ),
    tag: Type.Optional(Type.String({ description: 'The keyword tag suggested for the video.' })),
  },
  {
    ref: 'VideoSuggestionsTagSuggestion',
    description: "A single tag suggestion with it's relevance information.",
  },
)

export type VideoSuggestionsTagSuggestion = Static<typeof VideoSuggestionsTagSuggestionSchema>

export const VideoSuggestionsSchema = Type.Object(
  {
    editorSuggestions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('videoAutoLevels'),
          Type.Literal('videoStabilize'),
          Type.Literal('videoCrop'),
          Type.Literal('audioQuietAudioSwap'),
        ]),
        {
          description:
            'A list of video editing operations that might improve the video quality or playback experience of the uploaded video.',
        },
      ),
    ),
    processingErrors: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('audioFile'),
          Type.Literal('imageFile'),
          Type.Literal('projectFile'),
          Type.Literal('notAVideoFile'),
          Type.Literal('docFile'),
          Type.Literal('archiveFile'),
          Type.Literal('unsupportedSpatialAudioLayout'),
        ]),
        {
          description:
            "A list of errors that will prevent YouTube from successfully processing the uploaded video video. These errors indicate that, regardless of the video's current processing status, eventually, that status will almost certainly be failed.",
        },
      ),
    ),
    processingHints: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('nonStreamableMov'),
          Type.Literal('sendBestQualityVideo'),
          Type.Literal('sphericalVideo'),
          Type.Literal('spatialAudio'),
          Type.Literal('vrVideo'),
          Type.Literal('hdrVideo'),
        ]),
        {
          description:
            "A list of suggestions that may improve YouTube's ability to process the video.",
        },
      ),
    ),
    processingWarnings: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('unknownContainer'),
          Type.Literal('unknownVideoCodec'),
          Type.Literal('unknownAudioCodec'),
          Type.Literal('inconsistentResolution'),
          Type.Literal('hasEditlist'),
          Type.Literal('problematicVideoCodec'),
          Type.Literal('problematicAudioCodec'),
          Type.Literal('unsupportedVrStereoMode'),
          Type.Literal('unsupportedSphericalProjectionType'),
          Type.Literal('unsupportedHdrPixelFormat'),
          Type.Literal('unsupportedHdrColorMetadata'),
          Type.Literal('problematicHdrLookupTable'),
        ]),
        {
          description:
            'A list of reasons why YouTube may have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube actually processes the uploaded video file. In addition, they identify issues that are unlikely to cause the video processing to fail but that might cause problems such as sync issues, video artifacts, or a missing audio track.',
        },
      ),
    ),
    tagSuggestions: Type.Optional(
      Type.Array(VideoSuggestionsTagSuggestionSchema, {
        description:
          "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
      }),
    ),
  },
  {
    ref: 'VideoSuggestions',
    description:
      'Specifies suggestions on how to improve video content, including encoding hints, tag suggestions, and editor suggestions.',
  },
)

export type VideoSuggestions = Static<typeof VideoSuggestionsSchema>

export const VideoTopicDetailsSchema = Type.Object(
  {
    relevantTopicIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Similar to topic_id, except that these topics are merely relevant to the video. These are topics that may be mentioned in, or appear in the video. You can retrieve information about each topic using Freebase Topic API.',
      }),
    ),
    topicCategories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of Wikipedia URLs that provide a high-level description of the video's content.",
      }),
    ),
    topicIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of Freebase topic IDs that are centrally associated with the video. These are topics that are centrally featured in the video, and it can be said that the video is mainly about each of these. You can retrieve information about each topic using the < a href="http://wiki.freebase.com/wiki/Topic_API">Freebase Topic API.',
      }),
    ),
  },
  { ref: 'VideoTopicDetails', description: 'Freebase topic information related to the video.' },
)

export type VideoTopicDetails = Static<typeof VideoTopicDetailsSchema>

export const VideoSchema = Type.Object(
  {
    ageGating: Type.Optional(VideoAgeGatingSchema),
    contentDetails: Type.Optional(VideoContentDetailsSchema),
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    fileDetails: Type.Optional(VideoFileDetailsSchema),
    id: Type.Optional(
      Type.String({ description: 'The ID that YouTube uses to uniquely identify the video.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
        default: 'youtube#video',
      }),
    ),
    liveStreamingDetails: Type.Optional(VideoLiveStreamingDetailsSchema),
    localizations: Type.Optional(
      Type.Record(Type.String(), VideoLocalizationSchema, {
        description:
          'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
      }),
    ),
    monetizationDetails: Type.Optional(VideoMonetizationDetailsSchema),
    player: Type.Optional(VideoPlayerSchema),
    processingDetails: Type.Optional(VideoProcessingDetailsSchema),
    projectDetails: Type.Optional(VideoProjectDetailsSchema),
    recordingDetails: Type.Optional(VideoRecordingDetailsSchema),
    snippet: Type.Optional(VideoSnippetSchema),
    statistics: Type.Optional(VideoStatisticsSchema),
    status: Type.Optional(VideoStatusSchema),
    suggestions: Type.Optional(VideoSuggestionsSchema),
    topicDetails: Type.Optional(VideoTopicDetailsSchema),
  },
  { ref: 'Video', description: 'A *video* resource represents a YouTube video.' },
)

export type Video = Static<typeof VideoSchema>

export const VideoAbuseReportSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.String({ description: 'Additional comments regarding the abuse report.' }),
    ),
    language: Type.Optional(
      Type.String({ description: 'The language that the content was viewed in.' }),
    ),
    reasonId: Type.Optional(
      Type.String({
        description:
          'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
      }),
    ),
    secondaryReasonId: Type.Optional(
      Type.String({
        description:
          'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
      }),
    ),
    videoId: Type.Optional(
      Type.String({ description: 'The ID that YouTube uses to uniquely identify the video.' }),
    ),
  },
  { ref: 'VideoAbuseReport' },
)

export type VideoAbuseReport = Static<typeof VideoAbuseReportSchema>

export const VideoAbuseReportSecondaryReasonSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of this abuse report secondary reason.' }),
    ),
    label: Type.Optional(
      Type.String({ description: 'The localized label for this abuse report secondary reason.' }),
    ),
  },
  { ref: 'VideoAbuseReportSecondaryReason' },
)

export type VideoAbuseReportSecondaryReason = Static<typeof VideoAbuseReportSecondaryReasonSchema>

export const VideoAbuseReportReasonSnippetSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({ description: 'The localized label belonging to this abuse report reason.' }),
    ),
    secondaryReasons: Type.Optional(
      Type.Array(VideoAbuseReportSecondaryReasonSchema, {
        description:
          'The secondary reasons associated with this reason, if any are available. (There might be 0 or more.)',
      }),
    ),
  },
  {
    ref: 'VideoAbuseReportReasonSnippet',
    description: 'Basic details about a video category, such as its localized title.',
  },
)

export type VideoAbuseReportReasonSnippet = Static<typeof VideoAbuseReportReasonSnippetSchema>

export const VideoAbuseReportReasonSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(Type.String({ description: 'The ID of this abuse report reason.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReason"`.',
        default: 'youtube#videoAbuseReportReason',
      }),
    ),
    snippet: Type.Optional(VideoAbuseReportReasonSnippetSchema),
  },
  {
    ref: 'VideoAbuseReportReason',
    description:
      'A `__videoAbuseReportReason__` resource identifies a reason that a video could be reported as abusive. Video abuse report reasons are used with `video.ReportAbuse`.',
  },
)

export type VideoAbuseReportReason = Static<typeof VideoAbuseReportReasonSchema>

export const VideoAbuseReportReasonListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(VideoAbuseReportReasonSchema, {
        description: 'A list of valid abuse reasons that are used with `video.ReportAbuse`.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReasonListResponse"`.',
        default: 'youtube#videoAbuseReportReasonListResponse',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({ description: 'The `visitorId` identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'VideoAbuseReportReasonListResponse' },
)

export type VideoAbuseReportReasonListResponse = Static<
  typeof VideoAbuseReportReasonListResponseSchema
>

export const VideoCategorySnippetSchema = Type.Object(
  {
    assignable: Type.Optional(Type.Boolean()),
    channelId: Type.Optional(
      Type.String({
        description: 'The YouTube channel that created the video category.',
        default: 'UCBR8-60-B28hp2BmDPdntcQ',
      }),
    ),
    title: Type.Optional(Type.String({ description: "The video category's title." })),
  },
  {
    ref: 'VideoCategorySnippet',
    description: 'Basic details about a video category, such as its localized title.',
  },
)

export type VideoCategorySnippet = Static<typeof VideoCategorySnippetSchema>

export const VideoCategorySchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID that YouTube uses to uniquely identify the video category.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategory".',
        default: 'youtube#videoCategory',
      }),
    ),
    snippet: Type.Optional(VideoCategorySnippetSchema),
  },
  {
    ref: 'VideoCategory',
    description:
      'A *videoCategory* resource identifies a category that has been or could be associated with uploaded videos.',
  },
)

export type VideoCategory = Static<typeof VideoCategorySchema>

export const VideoCategoryListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(VideoCategorySchema, {
        description:
          'A list of video categories that can be associated with YouTube videos. In this map, the video category ID is the map key, and its value is the corresponding videoCategory resource.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategoryListResponse".',
        default: 'youtube#videoCategoryListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'VideoCategoryListResponse' },
)

export type VideoCategoryListResponse = Static<typeof VideoCategoryListResponseSchema>

export const VideoRatingSchema = Type.Object(
  {
    rating: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('like'), Type.Literal('dislike')], {
        description: 'Rating of a video.',
      }),
    ),
    videoId: Type.Optional(
      Type.String({ description: 'The ID that YouTube uses to uniquely identify the video.' }),
    ),
  },
  { ref: 'VideoRating', description: 'Basic details about rating of a video.' },
)

export type VideoRating = Static<typeof VideoRatingSchema>

export const VideoGetRatingResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(VideoRatingSchema, {
        description: 'A list of ratings that match the request criteria.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#videoGetRatingResponse".',
        default: 'youtube#videoGetRatingResponse',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'VideoGetRatingResponse' },
)

export type VideoGetRatingResponse = Static<typeof VideoGetRatingResponseSchema>

export const VideoListResponseSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of this resource.' })),
    eventId: Type.Optional(
      Type.String({
        description: 'Serialized EventId of the request which produced this response.',
        deprecated: true,
      }),
    ),
    items: Type.Optional(Type.Array(VideoSchema)),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#videoListResponse".',
        default: 'youtube#videoListResponse',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      }),
    ),
    pageInfo: Type.Optional(PageInfoSchema),
    prevPageToken: Type.Optional(
      Type.String({
        description:
          'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
    visitorId: Type.Optional(
      Type.String({ description: 'The visitorId identifies the visitor.', deprecated: true }),
    ),
  },
  { ref: 'VideoListResponse' },
)

export type VideoListResponse = Static<typeof VideoListResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/youtube': 'Manage your YouTube account',
        'https://www.googleapis.com/auth/youtube.channel-memberships.creator':
          'See a list of your current active channel members, their current level, and when they became a member',
        'https://www.googleapis.com/auth/youtube.force-ssl':
          'See, edit, and permanently delete your YouTube videos, ratings, comments and captions',
        'https://www.googleapis.com/auth/youtube.readonly': 'View your YouTube account',
        'https://www.googleapis.com/auth/youtube.upload': 'Manage your YouTube videos',
        'https://www.googleapis.com/auth/youtubepartner':
          'View and manage your assets and associated content on YouTube',
        'https://www.googleapis.com/auth/youtubepartner-channel-audit':
          'View private information of your YouTube channel relevant during the audit process with a YouTube partner',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/youtube': 'Manage your YouTube account',
        'https://www.googleapis.com/auth/youtube.channel-memberships.creator':
          'See a list of your current active channel members, their current level, and when they became a member',
        'https://www.googleapis.com/auth/youtube.force-ssl':
          'See, edit, and permanently delete your YouTube videos, ratings, comments and captions',
        'https://www.googleapis.com/auth/youtube.readonly': 'View your YouTube account',
        'https://www.googleapis.com/auth/youtube.upload': 'Manage your YouTube videos',
        'https://www.googleapis.com/auth/youtubepartner':
          'View and manage your assets and associated content on YouTube',
        'https://www.googleapis.com/auth/youtubepartner-channel-audit':
          'View private information of your YouTube channel relevant during the audit process with a YouTube partner',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
