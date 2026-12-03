import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AbuseTypeSchema = type({ 'id?': 'string' })

export type AbuseType = typeof AbuseTypeSchema.infer

export const EntitySchema = type({ 'id?': 'string', 'typeId?': 'string', 'url?': 'string' })

export type Entity = typeof EntitySchema.infer

export const RelatedEntitySchema = type({ 'entity?': EntitySchema })

export type RelatedEntity = typeof RelatedEntitySchema.infer

export const AbuseReportSchema = type({
  'abuseTypes?': type(AbuseTypeSchema).array(),
  'description?': 'string',
  'relatedEntities?': type(RelatedEntitySchema).array(),
  'subject?': EntitySchema,
})

export type AbuseReport = typeof AbuseReportSchema.infer

export const AccessPolicySchema = type({
  'allowed?': type('boolean').describe(
    'The value of allowed indicates whether the access to the policy is allowed or denied by default.',
  ),
  'exception?': type('string[]').describe(
    'A list of region codes that identify countries where the default policy do not apply.',
  ),
}).describe('Rights management policy for YouTube resources.')

export type AccessPolicy = typeof AccessPolicySchema.infer

export const ResourceIdSchema = type({
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.',
  ),
  'kind?': type('string').describe('The type of the API resource.'),
  'playlistId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.',
  ),
  'videoId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.',
  ),
}).describe('A resource id is a generic reference that points to another YouTube resource.')

export type ResourceId = typeof ResourceIdSchema.infer

export const ActivityContentDetailsBulletinSchema = type({
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information that identifies the resource associated with a bulletin post. @mutable youtube.activities.insert',
  ),
}).describe('Details about a channel bulletin post.')

export type ActivityContentDetailsBulletin = typeof ActivityContentDetailsBulletinSchema.infer

export const ActivityContentDetailsChannelItemSchema = type({
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information that identifies the resource that was added to the channel.',
  ),
}).describe('Details about a resource which was added to a channel.')

export type ActivityContentDetailsChannelItem = typeof ActivityContentDetailsChannelItemSchema.infer

export const ActivityContentDetailsCommentSchema = type({
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information that identifies the resource associated with the comment.',
  ),
}).describe('Information about a resource that received a comment.')

export type ActivityContentDetailsComment = typeof ActivityContentDetailsCommentSchema.infer

export const ActivityContentDetailsFavoriteSchema = type({
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information that identifies the resource that was marked as a favorite.',
  ),
}).describe('Information about a video that was marked as a favorite video.')

export type ActivityContentDetailsFavorite = typeof ActivityContentDetailsFavoriteSchema.infer

export const ActivityContentDetailsLikeSchema = type({
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information that identifies the rated resource.',
  ),
}).describe('Information about a resource that received a positive (like) rating.')

export type ActivityContentDetailsLike = typeof ActivityContentDetailsLikeSchema.infer

export const ActivityContentDetailsPlaylistItemSchema = type({
  'playlistId?': type('string').describe(
    'The value that YouTube uses to uniquely identify the playlist.',
  ),
  'playlistItemId?': type('string').describe('ID of the item within the playlist.'),
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information about the resource that was added to the playlist.',
  ),
}).describe('Information about a new playlist item.')

export type ActivityContentDetailsPlaylistItem =
  typeof ActivityContentDetailsPlaylistItemSchema.infer

export const ActivityContentDetailsPromotedItemSchema = type({
  'adTag?': type('string').describe('The URL the client should fetch to request a promoted item.'),
  'clickTrackingUrl?': type('string').describe(
    'The URL the client should ping to indicate that the user clicked through on this promoted item.',
  ),
  'creativeViewUrl?': type('string').describe(
    'The URL the client should ping to indicate that the user was shown this promoted item.',
  ),
  'ctaType?': type("'ctaTypeUnspecified' | 'visitAdvertiserSite'").describe(
    'The type of call-to-action, a message to the user indicating action that can be taken.',
  ),
  'customCtaButtonText?': type('string').describe(
    'The custom call-to-action button text. If specified, it will override the default button text for the cta_type.',
  ),
  'descriptionText?': type('string').describe(
    'The text description to accompany the promoted item.',
  ),
  'destinationUrl?': type('string').describe(
    "The URL the client should direct the user to, if the user chooses to visit the advertiser's website.",
  ),
  'forecastingUrl?': type('string[]').describe(
    'The list of forecasting URLs. The client should ping all of these URLs when a promoted item is not available, to indicate that a promoted item could have been shown.',
  ),
  'impressionUrl?': type('string[]').describe(
    'The list of impression URLs. The client should ping all of these URLs to indicate that the user was shown this promoted item.',
  ),
  'videoId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the promoted video.',
  ),
}).describe('Details about a resource which is being promoted.')

export type ActivityContentDetailsPromotedItem =
  typeof ActivityContentDetailsPromotedItemSchema.infer

export const ActivityContentDetailsRecommendationSchema = type({
  'reason?': type(
    "'reasonUnspecified' | 'videoFavorited' | 'videoLiked' | 'videoWatched'",
  ).describe('The reason that the resource is recommended to the user.'),
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information that identifies the recommended resource.',
  ),
  'seedResourceId?': ResourceIdSchema.describe(
    'The seedResourceId object contains information about the resource that caused the recommendation.',
  ),
}).describe('Information that identifies the recommended resource.')

export type ActivityContentDetailsRecommendation =
  typeof ActivityContentDetailsRecommendationSchema.infer

export const ActivityContentDetailsSocialSchema = type({
  'author?': type('string').describe('The author of the social network post.'),
  'imageUrl?': type('string').describe("An image of the post's author."),
  'referenceUrl?': type('string').describe('The URL of the social network post.'),
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object encapsulates information that identifies the resource associated with a social network post.',
  ),
  'type?': type("'unspecified' | 'googlePlus' | 'facebook' | 'twitter'").describe(
    'The name of the social network.',
  ),
}).describe('Details about a social network post.')

export type ActivityContentDetailsSocial = typeof ActivityContentDetailsSocialSchema.infer

export const ActivityContentDetailsSubscriptionSchema = type({
  'resourceId?': ResourceIdSchema.describe(
    'The resourceId object contains information that identifies the resource that the user subscribed to.',
  ),
}).describe('Information about a channel that a user subscribed to.')

export type ActivityContentDetailsSubscription =
  typeof ActivityContentDetailsSubscriptionSchema.infer

export const ActivityContentDetailsUploadSchema = type({
  'videoId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the uploaded video.',
  ),
}).describe('Information about the uploaded video.')

export type ActivityContentDetailsUpload = typeof ActivityContentDetailsUploadSchema.infer

export const ActivityContentDetailsSchema = type({
  'bulletin?': ActivityContentDetailsBulletinSchema.describe(
    'The bulletin object contains details about a channel bulletin post. This object is only present if the snippet.type is bulletin.',
  ),
  'channelItem?': ActivityContentDetailsChannelItemSchema.describe(
    'The channelItem object contains details about a resource which was added to a channel. This property is only present if the snippet.type is channelItem.',
  ),
  'comment?': ActivityContentDetailsCommentSchema.describe(
    'The comment object contains information about a resource that received a comment. This property is only present if the snippet.type is comment.',
  ),
  'favorite?': ActivityContentDetailsFavoriteSchema.describe(
    'The favorite object contains information about a video that was marked as a favorite video. This property is only present if the snippet.type is favorite.',
  ),
  'like?': ActivityContentDetailsLikeSchema.describe(
    'The like object contains information about a resource that received a positive (like) rating. This property is only present if the snippet.type is like.',
  ),
  'playlistItem?': ActivityContentDetailsPlaylistItemSchema.describe(
    'The playlistItem object contains information about a new playlist item. This property is only present if the snippet.type is playlistItem.',
  ),
  'promotedItem?': ActivityContentDetailsPromotedItemSchema.describe(
    'The promotedItem object contains details about a resource which is being promoted. This property is only present if the snippet.type is promotedItem.',
  ),
  'recommendation?': ActivityContentDetailsRecommendationSchema.describe(
    'The recommendation object contains information about a recommended resource. This property is only present if the snippet.type is recommendation.',
  ),
  'social?': ActivityContentDetailsSocialSchema.describe(
    'The social object contains details about a social network post. This property is only present if the snippet.type is social.',
  ),
  'subscription?': ActivityContentDetailsSubscriptionSchema.describe(
    'The subscription object contains information about a channel that a user subscribed to. This property is only present if the snippet.type is subscription.',
  ),
  'upload?': ActivityContentDetailsUploadSchema.describe(
    'The upload object contains information about the uploaded video. This property is only present if the snippet.type is upload.',
  ),
}).describe(
  'Details about the content of an activity: the video that was shared, the channel that was subscribed to, etc.',
)

export type ActivityContentDetails = typeof ActivityContentDetailsSchema.infer

export const ThumbnailSchema = type({
  'height?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    '(Optional) Height of the thumbnail image.',
  ),
  'url?': type('string').describe("The thumbnail image's URL."),
  'width?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    '(Optional) Width of the thumbnail image.',
  ),
}).describe('A thumbnail is an image representing a YouTube resource.')

export type Thumbnail = typeof ThumbnailSchema.infer

export const ThumbnailDetailsSchema = type({
  'high?': ThumbnailSchema.describe('The high quality image for this resource.'),
  'maxres?': ThumbnailSchema.describe('The maximum resolution quality image for this resource.'),
  'medium?': ThumbnailSchema.describe('The medium quality image for this resource.'),
  'standard?': ThumbnailSchema.describe('The standard quality image for this resource.'),
}).describe('Internal representation of thumbnails for a YouTube resource.')

export type ThumbnailDetails = typeof ThumbnailDetailsSchema.infer

export const ActivitySnippetSchema = type({
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the channel associated with the activity.',
  ),
  'channelTitle?': type('string').describe(
    'Channel title for the channel responsible for this activity',
  ),
  'description?': type('string').describe(
    'The description of the resource primarily associated with the activity. @mutable youtube.activities.insert',
  ),
  'groupId?': type('string').describe(
    "The group ID associated with the activity. A group ID identifies user events that are associated with the same user and resource. For example, if a user rates a video and marks the same video as a favorite, the entries for those events would have the same group ID in the user's activity feed. In your user interface, you can avoid repetition by grouping events with the same groupId value.",
  ),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the video was uploaded.'),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the resource that is primarily associated with the activity. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
  ),
  'title?': type('string').describe(
    'The title of the resource primarily associated with the activity.',
  ),
  'type?': type(
    "'typeUnspecified' | 'upload' | 'like' | 'favorite' | 'comment' | 'subscription' | 'playlistItem' | 'recommendation' | 'bulletin' | 'social' | 'channelItem' | 'promotedItem'",
  ).describe('The type of activity that the resource describes.'),
}).describe(
  'Basic details about an activity, including title, description, thumbnails, activity type and group. Next ID: 12',
)

export type ActivitySnippet = typeof ActivitySnippetSchema.infer

export const ActivitySchema = type({
  'contentDetails?': ActivityContentDetailsSchema.describe(
    "The contentDetails object contains information about the content associated with the activity. For example, if the snippet.type value is videoRated, then the contentDetails object's content identifies the rated video.",
  ),
  'etag?': type('string').describe('Etag of this resource'),
  'id?': type('string').describe('The ID that YouTube uses to uniquely identify the activity.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#activity".',
  ),
  'snippet?': ActivitySnippetSchema.describe(
    "The snippet object contains basic details about the activity, including the activity's type and group ID.",
  ),
}).describe(
  'An *activity* resource contains information about an action that a particular channel, or user, has taken on YouTube.The actions reported in activity feeds include rating a video, sharing a video, marking a video as a favorite, commenting on a video, uploading a video, and so forth. Each activity resource identifies the type of action, the channel associated with the action, and the resource(s) associated with the action, such as the video that was rated or uploaded.',
)

export type Activity = typeof ActivitySchema.infer

export const PageInfoSchema = type({
  'resultsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results included in the API response.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results in the result set.',
  ),
}).describe(
  'Paging details for lists of resources, including total number of items available and number of resources returned in a single page.',
)

export type PageInfo = typeof PageInfoSchema.infer

export const TokenPaginationSchema = type({}).describe(
  'Stub token pagination template to suppress results.',
)

export type TokenPagination = typeof TokenPaginationSchema.infer

export const ActivityListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(ActivitySchema).array(),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#activityListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type ActivityListResponse = typeof ActivityListResponseSchema.infer

export const CaptionSnippetSchema = type({
  'audioTrackType?': type("'unknown' | 'primary' | 'commentary' | 'descriptive'").describe(
    'The type of audio track associated with the caption track.',
  ),
  'failureReason?': type("'unknownFormat' | 'unsupportedFormat' | 'processingFailed'").describe(
    "The reason that YouTube failed to process the caption track. This property is only present if the state property's value is failed.",
  ),
  'isAutoSynced?': type('boolean').describe(
    'Indicates whether YouTube synchronized the caption track to the audio track in the video. The value will be true if a sync was explicitly requested when the caption track was uploaded. For example, when calling the captions.insert or captions.update methods, you can set the sync parameter to true to instruct YouTube to sync the uploaded track to the video. If the value is false, YouTube uses the time codes in the uploaded caption track to determine when to display captions.',
  ),
  'isCC?': type('boolean').describe(
    'Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is false.',
  ),
  'isDraft?': type('boolean').describe(
    'Indicates whether the caption track is a draft. If the value is true, then the track is not publicly visible. The default value is false. @mutable youtube.captions.insert youtube.captions.update',
  ),
  'isEasyReader?': type('boolean').describe(
    'Indicates whether caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is false.',
  ),
  'isLarge?': type('boolean').describe(
    'Indicates whether the caption track uses large text for the vision-impaired. The default value is false.',
  ),
  'language?': type('string').describe(
    'The language of the caption track. The property value is a BCP-47 language tag.',
  ),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the caption track was last updated.'),
  'name?': type('string').describe(
    'The name of the caption track. The name is intended to be visible to the user as an option during playback.',
  ),
  'status?': type("'serving' | 'syncing' | 'failed'").describe("The caption track's status."),
  'trackKind?': type("'standard' | 'ASR' | 'forced'").describe("The caption track's type."),
  'videoId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the video associated with the caption track. @mutable youtube.captions.insert',
  ),
}).describe('Basic details about a caption track, such as its language and name.')

export type CaptionSnippet = typeof CaptionSnippetSchema.infer

export const CaptionSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the caption track.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#caption".',
  ),
  'snippet?': CaptionSnippetSchema.describe(
    'The snippet object contains basic details about the caption.',
  ),
}).describe(
  'A *caption* resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.',
)

export type Caption = typeof CaptionSchema.infer

export const CaptionListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(CaptionSchema)
    .array()
    .describe('A list of captions that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#captionListResponse".',
  ),
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type CaptionListResponse = typeof CaptionListResponseSchema.infer

export const IngestionInfoSchema = type({
  'backupIngestionAddress?': type('string').describe(
    'The backup ingestion URL that you should use to stream video to YouTube. You have the option of simultaneously streaming the content that you are sending to the ingestionAddress to this URL.',
  ),
  'ingestionAddress?': type('string').describe(
    'The primary ingestion URL that you should use to stream video to YouTube. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or you may need to concatenate them in the following format: *STREAM_URL/STREAM_NAME* ',
  ),
  'rtmpsBackupIngestionAddress?': type('string').describe(
    'This ingestion url may be used instead of backupIngestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
  ),
  'rtmpsIngestionAddress?': type('string').describe(
    'This ingestion url may be used instead of ingestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
  ),
  'streamName?': type('string').describe(
    'The stream name that YouTube assigns to the video stream.',
  ),
}).describe('Describes information necessary for ingesting an RTMP, HTTP, or SRT stream.')

export type IngestionInfo = typeof IngestionInfoSchema.infer

export const CdnSettingsSchema = type({
  'format?': type('string').describe(
    'The format of the video stream that you are sending to Youtube. ',
  ),
  'frameRate?': type("'30fps' | '60fps' | 'variable'").describe(
    'The frame rate of the inbound video data.',
  ),
  'ingestionInfo?': IngestionInfoSchema.describe(
    'The ingestionInfo object contains information that YouTube provides that you need to transmit your RTMP or HTTP stream to YouTube.',
  ),
  'ingestionType?': type("'rtmp' | 'dash' | 'webrtc' | 'hls'").describe(
    ' The method or protocol used to transmit the video stream.',
  ),
  'resolution?': type(
    "'240p' | '360p' | '480p' | '720p' | '1080p' | '1440p' | '2160p' | 'variable'",
  ).describe('The resolution of the inbound video data.'),
}).describe('Brief description of the live stream cdn settings.')

export type CdnSettings = typeof CdnSettingsSchema.infer

export const ChannelAuditDetailsSchema = type({
  'communityGuidelinesGoodStanding?': type('boolean').describe(
    'Whether or not the channel respects the community guidelines.',
  ),
  'contentIdClaimsGoodStanding?': type('boolean').describe(
    'Whether or not the channel has any unresolved claims.',
  ),
  'copyrightStrikesGoodStanding?': type('boolean').describe(
    'Whether or not the channel has any copyright strikes.',
  ),
}).describe(
  'The auditDetails object encapsulates channel data that is relevant for YouTube Partners during the audit process.',
)

export type ChannelAuditDetails = typeof ChannelAuditDetailsSchema.infer

export const ChannelSettingsSchema = type({
  'country?': type('string').describe('The country of the channel.'),
  'defaultLanguage?': 'string',
  'defaultTab?': type('string').describe(
    'Which content tab users should see when viewing the channel.',
  ),
  'description?': type('string').describe('Specifies the channel description.'),
  'featuredChannelsTitle?': type('string').describe('Title for the featured channels tab.'),
  'featuredChannelsUrls?': type('string[]').describe('The list of featured channels.'),
  'keywords?': type('string').describe(
    'Lists keywords associated with the channel, comma-separated.',
  ),
  'moderateComments?': type('boolean').describe(
    'Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.',
  ),
  'profileColor?': type('string').describe(
    'A prominent color that can be rendered on this channel page.',
  ),
  'showBrowseView?': type('boolean').describe(
    'Whether the tab to browse the videos should be displayed.',
  ),
  'showRelatedChannels?': type('boolean').describe('Whether related channels should be proposed.'),
  'title?': type('string').describe('Specifies the channel title.'),
  'trackingAnalyticsAccountId?': type('string').describe(
    'The ID for a Google Analytics account to track and measure traffic to the channels.',
  ),
  'unsubscribedTrailer?': type('string').describe(
    'The trailer of the channel, for users that are not subscribers.',
  ),
}).describe('Branding properties for the channel view.')

export type ChannelSettings = typeof ChannelSettingsSchema.infer

export const PropertyValueSchema = type({
  'property?': type('string').describe('A property.'),
  'value?': type('string').describe("The property's value."),
}).describe('A pair Property / Value.')

export type PropertyValue = typeof PropertyValueSchema.infer

export const LanguageTagSchema = type({ 'value?': 'string' })

export type LanguageTag = typeof LanguageTagSchema.infer

export const LocalizedStringSchema = type({ 'language?': 'string', 'value?': 'string' })

export type LocalizedString = typeof LocalizedStringSchema.infer

export const LocalizedPropertySchema = type({
  'defaultLanguage?': LanguageTagSchema.describe('The language of the default property.'),
  'localized?': type(LocalizedStringSchema).array(),
})

export type LocalizedProperty = typeof LocalizedPropertySchema.infer

export const ImageSettingsSchema = type({
  'backgroundImageUrl?': LocalizedPropertySchema.describe(
    'The URL for the background image shown on the video watch page. The image should be 1200px by 615px, with a maximum file size of 128k.',
  ),
  'bannerExternalUrl?': type('string').describe(
    'This is generated when a ChannelBanner.Insert request has succeeded for the given channel.',
  ),
  'bannerImageUrl?': type('string').describe('Banner image. Desktop size (1060x175).'),
  'bannerMobileExtraHdImageUrl?': type('string').describe(
    'Banner image. Mobile size high resolution (1440x395).',
  ),
  'bannerMobileHdImageUrl?': type('string').describe(
    'Banner image. Mobile size high resolution (1280x360).',
  ),
  'bannerMobileImageUrl?': type('string').describe('Banner image. Mobile size (640x175).'),
  'bannerMobileLowImageUrl?': type('string').describe(
    'Banner image. Mobile size low resolution (320x88).',
  ),
  'bannerMobileMediumHdImageUrl?': type('string').describe(
    'Banner image. Mobile size medium/high resolution (960x263).',
  ),
  'bannerTabletExtraHdImageUrl?': type('string').describe(
    'Banner image. Tablet size extra high resolution (2560x424).',
  ),
  'bannerTabletHdImageUrl?': type('string').describe(
    'Banner image. Tablet size high resolution (2276x377).',
  ),
  'bannerTabletImageUrl?': type('string').describe('Banner image. Tablet size (1707x283).'),
  'bannerTabletLowImageUrl?': type('string').describe(
    'Banner image. Tablet size low resolution (1138x188).',
  ),
  'bannerTvHighImageUrl?': type('string').describe(
    'Banner image. TV size high resolution (1920x1080).',
  ),
  'bannerTvImageUrl?': type('string').describe(
    'Banner image. TV size extra high resolution (2120x1192).',
  ),
  'bannerTvLowImageUrl?': type('string').describe(
    'Banner image. TV size low resolution (854x480).',
  ),
  'bannerTvMediumImageUrl?': type('string').describe(
    'Banner image. TV size medium resolution (1280x720).',
  ),
  'largeBrandedBannerImageImapScript?': LocalizedPropertySchema.describe(
    'The image map script for the large banner image.',
  ),
  'largeBrandedBannerImageUrl?': LocalizedPropertySchema.describe(
    'The URL for the 854px by 70px image that appears below the video player in the expanded video view of the video watch page.',
  ),
  'smallBrandedBannerImageImapScript?': LocalizedPropertySchema.describe(
    'The image map script for the small banner image.',
  ),
  'smallBrandedBannerImageUrl?': LocalizedPropertySchema.describe(
    'The URL for the 640px by 70px banner image that appears below the video player in the default view of the video watch page. The URL for the image that appears above the top-left corner of the video player. This is a 25-pixel-high image with a flexible width that cannot exceed 170 pixels.',
  ),
  'trackingImageUrl?': type('string').describe(
    'The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.',
  ),
  'watchIconImageUrl?': 'string',
}).describe('Branding properties for images associated with the channel.')

export type ImageSettings = typeof ImageSettingsSchema.infer

export const WatchSettingsSchema = type({
  'backgroundColor?': type('string').describe(
    "The text color for the video watch page's branded area.",
  ),
  'featuredPlaylistId?': type('string').describe(
    'An ID that uniquely identifies a playlist that displays next to the video player.',
  ),
  'textColor?': type('string').describe(
    "The background color for the video watch page's branded area.",
  ),
}).describe('Branding properties for the watch. All deprecated.')

export type WatchSettings = typeof WatchSettingsSchema.infer

export const ChannelBrandingSettingsSchema = type({
  'channel?': ChannelSettingsSchema.describe('Branding properties for the channel view.'),
  'hints?': type(PropertyValueSchema)
    .array()
    .describe('Additional experimental branding properties.'),
  'image?': ImageSettingsSchema.describe('Branding properties for branding images.'),
  'watch?': WatchSettingsSchema.describe('Branding properties for the watch page.'),
}).describe('Branding properties of a YouTube channel.')

export type ChannelBrandingSettings = typeof ChannelBrandingSettingsSchema.infer

export const ChannelContentDetailsSchema = type({
  'relatedPlaylists?': type({
    'favorites?': type('string').describe(
      'The ID of the playlist that contains the channel"s favorite videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
    ),
    'likes?': type('string').describe(
      'The ID of the playlist that contains the channel"s liked videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
    ),
    'uploads?': type('string').describe(
      'The ID of the playlist that contains the channel"s uploaded videos. Use the videos.insert method to upload new videos and the videos.delete method to delete previously uploaded videos.',
    ),
    'watchHistory?': type('string').describe(
      'The ID of the playlist that contains the channel"s watch history. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
    ),
    'watchLater?': type('string').describe(
      'The ID of the playlist that contains the channel"s watch later playlist. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
    ),
  }),
}).describe('Details about the content of a channel.')

export type ChannelContentDetails = typeof ChannelContentDetailsSchema.infer

export const ChannelContentOwnerDetailsSchema = type({
  'contentOwner?': type('string').describe('The ID of the content owner linked to the channel.'),
  'timeLinked?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel was linked to the content owner.'),
}).describe(
  'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
)

export type ChannelContentOwnerDetails = typeof ChannelContentOwnerDetailsSchema.infer

export const ChannelConversionPingSchema = type({
  'context?': type("'subscribe' | 'unsubscribe' | 'cview'").describe(
    'Defines the context of the ping.',
  ),
  'conversionUrl?': type('string').describe(
    "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
  ),
}).describe(
  'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
)

export type ChannelConversionPing = typeof ChannelConversionPingSchema.infer

export const ChannelConversionPingsSchema = type({
  'pings?': type(ChannelConversionPingSchema)
    .array()
    .describe(
      'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
    ),
}).describe(
  'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
)

export type ChannelConversionPings = typeof ChannelConversionPingsSchema.infer

export const ChannelLocalizationSchema = type({
  'description?': type('string').describe("The localized strings for channel's description."),
  'title?': type('string').describe("The localized strings for channel's title."),
}).describe('Channel localization setting')

export type ChannelLocalization = typeof ChannelLocalizationSchema.infer

export const ChannelSnippetSchema = type({
  'country?': type('string').describe('The country of the channel.'),
  'customUrl?': type('string').describe('The custom url of the channel.'),
  'defaultLanguage?': type('string').describe(
    "The language of the channel's default title and description.",
  ),
  'description?': type('string').describe('The description of the channel.'),
  'localized?': ChannelLocalizationSchema.describe('Localized title and description, read-only.'),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the channel was created.'),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail. When displaying thumbnails in your application, make sure that your code uses the image URLs exactly as they are returned in API responses. For example, your application should not use the http domain instead of the https domain in a URL returned in an API response. Beginning in July 2018, channel thumbnail URLs will only be available in the https domain, which is how the URLs appear in API responses. After that time, you might see broken images in your application if it tries to load YouTube images from the http domain. Thumbnail images might be empty for newly created channels and might take up to one day to populate.',
  ),
  'title?': type('string').describe("The channel's title."),
}).describe('Basic details about a channel, including title, description and thumbnails.')

export type ChannelSnippet = typeof ChannelSnippetSchema.infer

export const ChannelStatisticsSchema = type({
  'commentCount?': type('string').describe('The number of comments for the channel.'),
  'hiddenSubscriberCount?': type('boolean').describe(
    'Whether or not the number of subscribers is shown for this user.',
  ),
  'subscriberCount?': type('string').describe('The number of subscribers that the channel has.'),
  'videoCount?': type('string').describe('The number of videos uploaded to the channel.'),
  'viewCount?': type('string').describe('The number of times the channel has been viewed.'),
}).describe(
  'Statistics about a channel: number of subscribers, number of videos in the channel, etc.',
)

export type ChannelStatistics = typeof ChannelStatisticsSchema.infer

export const ChannelStatusSchema = type({
  'isLinked?': type('boolean').describe(
    "If true, then the user is linked to either a YouTube username or G+ account. Otherwise, the user doesn't have a public YouTube identity.",
  ),
  'longUploadsStatus?': type(
    "'longUploadsUnspecified' | 'allowed' | 'eligible' | 'disallowed'",
  ).describe(
    'The long uploads status of this channel. See https://support.google.com/youtube/answer/71673 for more information.',
  ),
  'madeForKids?': 'boolean',
  'privacyStatus?': type("'public' | 'unlisted' | 'private'").describe(
    'Privacy status of the channel.',
  ),
  'selfDeclaredMadeForKids?': 'boolean',
}).describe('JSON template for the status part of a channel.')

export type ChannelStatus = typeof ChannelStatusSchema.infer

export const ChannelTopicDetailsSchema = type({
  'topicCategories?': type('string[]').describe(
    "A list of Wikipedia URLs that describe the channel's content.",
  ),
  'topicIds?': type('string[]').describe(
    'A list of Freebase topic IDs associated with the channel. You can retrieve information about each topic using the Freebase Topic API.',
  ),
}).describe('Freebase topic information related to the channel.')

export type ChannelTopicDetails = typeof ChannelTopicDetailsSchema.infer

export const ChannelSchema = type({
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
  'id?': type('string').describe('The ID that YouTube uses to uniquely identify the channel.'),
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
}).describe('A *channel* resource contains information about a YouTube channel.')

export type Channel = typeof ChannelSchema.infer

export const ChannelBannerResourceSchema = type({
  'etag?': 'string',
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#channelBannerResource".',
  ),
  'url?': type('string').describe('The URL of this banner image.'),
}).describe('A channel banner returned as the response to a channel_banner.insert call.')

export type ChannelBannerResource = typeof ChannelBannerResourceSchema.infer

export const ChannelListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(ChannelSchema).array(),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#channelListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type ChannelListResponse = typeof ChannelListResponseSchema.infer

export const ChannelProfileDetailsSchema = type({
  'channelId?': type('string').describe('The YouTube channel ID.'),
  'channelUrl?': type('string').describe("The channel's URL."),
  'displayName?': type('string').describe("The channel's display name."),
  'profileImageUrl?': type('string').describe("The channels's avatar URL."),
})

export type ChannelProfileDetails = typeof ChannelProfileDetailsSchema.infer

export const ChannelSectionContentDetailsSchema = type({
  'channels?': type('string[]').describe('The channel ids for type multiple_channels.'),
  'playlists?': type('string[]').describe(
    'The playlist ids for type single_playlist and multiple_playlists. For singlePlaylist, only one playlistId is allowed.',
  ),
}).describe('Details about a channelsection, including playlists and channels.')

export type ChannelSectionContentDetails = typeof ChannelSectionContentDetailsSchema.infer

export const ChannelSectionLocalizationSchema = type({
  'title?': type('string').describe("The localized strings for channel section's title."),
}).describe('ChannelSection localization setting')

export type ChannelSectionLocalization = typeof ChannelSectionLocalizationSchema.infer

export const ChannelSectionSnippetSchema = type({
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the channel that published the channel section.',
  ),
  'defaultLanguage?': type('string').describe(
    "The language of the channel section's default title and description.",
  ),
  'localized?': ChannelSectionLocalizationSchema.describe('Localized title, read-only.'),
  'position?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The position of the channel section in the channel.',
  ),
  'style?': type("'channelsectionStyleUnspecified' | 'horizontalRow' | 'verticalList'").describe(
    'The style of the channel section.',
  ),
  'title?': type('string').describe(
    "The channel section's title for multiple_playlists and multiple_channels.",
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('The type of the channel section.'),
}).describe('Basic details about a channel section, including title, style and position.')

export type ChannelSectionSnippet = typeof ChannelSectionSnippetSchema.infer

export const ChannelSectionTargetingSchema = type({
  'countries?': type('string[]').describe('The country the channel section is targeting.'),
  'languages?': type('string[]').describe('The language the channel section is targeting.'),
  'regions?': type('string[]').describe('The region the channel section is targeting.'),
}).describe('ChannelSection targeting setting.')

export type ChannelSectionTargeting = typeof ChannelSectionTargetingSchema.infer

export const ChannelSectionSchema = type({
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
})

export type ChannelSection = typeof ChannelSectionSchema.infer

export const ChannelSectionListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(ChannelSectionSchema)
    .array()
    .describe('A list of ChannelSections that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSectionListResponse".',
  ),
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type ChannelSectionListResponse = typeof ChannelSectionListResponseSchema.infer

export const ChannelToStoreLinkDetailsBillingDetailsSchema = type({
  'billingStatus?': type(
    "'billingStatusUnspecified' | 'billingStatusPending' | 'billingStatusActive' | 'billingStatusInactive'",
  ).describe('The current billing profile status.'),
}).describe('Information specific to billing.')

export type ChannelToStoreLinkDetailsBillingDetails =
  typeof ChannelToStoreLinkDetailsBillingDetailsSchema.infer

export const ChannelToStoreLinkDetailsSchema = type({
  'billingDetails?': ChannelToStoreLinkDetailsBillingDetailsSchema.describe(
    'Information specific to billing (read-only).',
  ),
  'merchantId?': type('string').describe('Google Merchant Center id of the store.'),
  'storeName?': type('string').describe('Name of the store.'),
  'storeUrl?': type('string').describe('Landing page of the store.'),
}).describe(
  'Information specific to a store on a merchandising platform linked to a YouTube channel.',
)

export type ChannelToStoreLinkDetails = typeof ChannelToStoreLinkDetailsSchema.infer

export const CommentSnippetAuthorChannelIdSchema = type({ 'value?': 'string' }).describe(
  "The id of the author's YouTube channel, if any.",
)

export type CommentSnippetAuthorChannelId = typeof CommentSnippetAuthorChannelIdSchema.infer

export const CommentSnippetSchema = type({
  'authorChannelId?': CommentSnippetAuthorChannelIdSchema,
  'authorChannelUrl?': type('string').describe("Link to the author's YouTube channel, if any."),
  'authorDisplayName?': type('string').describe('The name of the user who posted the comment.'),
  'authorProfileImageUrl?': type('string').describe(
    'The URL for the avatar of the user who posted the comment.',
  ),
  'canRate?': type('boolean').describe('Whether the current viewer can rate this comment.'),
  'channelId?': type('string').describe(
    "The id of the corresponding YouTube channel. In case of a channel comment this is the channel the comment refers to. In case of a video comment it's the video's channel.",
  ),
  'likeCount?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The total number of likes this comment has received.',
  ),
  'moderationStatus?': type("'published' | 'heldForReview' | 'likelySpam' | 'rejected'").describe(
    "The comment's moderation status. Will not be set if the comments were requested through the id filter.",
  ),
  'parentId?': type('string').describe(
    'The unique id of the parent comment, only set for replies.',
  ),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the comment was originally published.'),
  'textDisplay?': type('string').describe(
    "The comment's text. The format is either plain text or HTML dependent on what has been requested. Even the plain text representation may differ from the text originally posted in that it may replace video links with video titles etc.",
  ),
  'textOriginal?': type('string').describe(
    "The comment's original raw text as initially posted or last updated. The original text will only be returned if it is accessible to the viewer, which is only guaranteed if the viewer is the comment's author.",
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the comment was last updated.'),
  'videoId?': type('string').describe('The ID of the video the comment refers to, if any.'),
  'viewerRating?': type("'none' | 'like' | 'dislike'").describe(
    'The rating the viewer has given to this comment. For the time being this will never return RATE_TYPE_DISLIKE and instead return RATE_TYPE_NONE. This may change in the future.',
  ),
}).describe('Basic details about a comment, such as its author and text.')

export type CommentSnippet = typeof CommentSnippetSchema.infer

export const CommentSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube uses to uniquely identify the comment.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
  ),
  'snippet?': CommentSnippetSchema.describe(
    'The snippet object contains basic details about the comment.',
  ),
}).describe('A *comment* represents a single YouTube comment.')

export type Comment = typeof CommentSchema.infer

export const CommentListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(CommentSchema)
    .array()
    .describe('A list of comments that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#commentListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type CommentListResponse = typeof CommentListResponseSchema.infer

export const CommentThreadRepliesSchema = type({
  'comments?': type(CommentSchema)
    .array()
    .describe(
      'A limited number of replies. Unless the number of replies returned equals total_reply_count in the snippet the returned replies are only a subset of the total number of replies.',
    ),
}).describe('Comments written in (direct or indirect) reply to the top level comment.')

export type CommentThreadReplies = typeof CommentThreadRepliesSchema.infer

export const CommentThreadSnippetSchema = type({
  'canReply?': type('boolean').describe(
    'Whether the current viewer of the thread can reply to it. This is viewer specific - other viewers may see a different value for this field.',
  ),
  'channelId?': type('string').describe(
    "The YouTube channel the comments in the thread refer to or the channel with the video the comments refer to. If video_id isn't set the comments refer to the channel itself.",
  ),
  'isPublic?': type('boolean').describe(
    'Whether the thread (and therefore all its comments) is visible to all YouTube users.',
  ),
  'topLevelComment?': CommentSchema.describe('The top level comment of this thread.'),
  'totalReplyCount?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The total number of replies (not including the top level comment).',
  ),
  'videoId?': type('string').describe(
    'The ID of the video the comments refer to, if any. No video_id implies a channel discussion comment.',
  ),
}).describe('Basic details about a comment thread.')

export type CommentThreadSnippet = typeof CommentThreadSnippetSchema.infer

export const CommentThreadSchema = type({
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
}).describe(
  'A *comment thread* represents information that applies to a top level comment and all its replies. It can also include the top level comment itself and some of the replies.',
)

export type CommentThread = typeof CommentThreadSchema.infer

export const CommentThreadListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(CommentThreadSchema)
    .array()
    .describe('A list of comment threads that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThreadListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type CommentThreadListResponse = typeof CommentThreadListResponseSchema.infer

export const ContentRatingSchema = type({
  'acbRating?': type(
    "'acbUnspecified' | 'acbE' | 'acbP' | 'acbC' | 'acbG' | 'acbPg' | 'acbM' | 'acbMa15plus' | 'acbR18plus' | 'acbUnrated'",
  ).describe(
    "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
  ),
  'agcomRating?': type(
    "'agcomUnspecified' | 'agcomT' | 'agcomVm14' | 'agcomVm18' | 'agcomUnrated'",
  ).describe(
    "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
  ),
  'anatelRating?': type(
    "'anatelUnspecified' | 'anatelF' | 'anatelI' | 'anatelI7' | 'anatelI10' | 'anatelI12' | 'anatelR' | 'anatelA' | 'anatelUnrated'",
  ).describe(
    "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
  ),
  'bbfcRating?': type(
    "'bbfcUnspecified' | 'bbfcU' | 'bbfcPg' | 'bbfc12a' | 'bbfc12' | 'bbfc15' | 'bbfc18' | 'bbfcR18' | 'bbfcUnrated'",
  ).describe("The video's British Board of Film Classification (BBFC) rating."),
  'bfvcRating?': type(
    "'bfvcUnspecified' | 'bfvcG' | 'bfvcE' | 'bfvc13' | 'bfvc15' | 'bfvc18' | 'bfvc20' | 'bfvcB' | 'bfvcUnrated'",
  ).describe("The video's rating from Thailand's Board of Film and Video Censors."),
  'bmukkRating?': type(
    "'bmukkUnspecified' | 'bmukkAa' | 'bmukk6' | 'bmukk8' | 'bmukk10' | 'bmukk12' | 'bmukk14' | 'bmukk16' | 'bmukkUnrated'",
  ).describe(
    "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
  ),
  'catvRating?': type(
    "'catvUnspecified' | 'catvC' | 'catvC8' | 'catvG' | 'catvPg' | 'catv14plus' | 'catv18plus' | 'catvUnrated' | 'catvE'",
  ).describe(
    "Rating system for Canadian TV - Canadian TV Classification System The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
  ),
  'catvfrRating?': type(
    "'catvfrUnspecified' | 'catvfrG' | 'catvfr8plus' | 'catvfr13plus' | 'catvfr16plus' | 'catvfr18plus' | 'catvfrUnrated' | 'catvfrE'",
  ).describe(
    "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
  ),
  'cbfcRating?': type(
    "'cbfcUnspecified' | 'cbfcU' | 'cbfcUA' | 'cbfcUA7plus' | 'cbfcUA13plus' | 'cbfcUA16plus' | 'cbfcA' | 'cbfcS' | 'cbfcUnrated'",
  ).describe("The video's Central Board of Film Certification (CBFC - India) rating."),
  'cccRating?': type(
    "'cccUnspecified' | 'cccTe' | 'ccc6' | 'ccc14' | 'ccc18' | 'ccc18v' | 'ccc18s' | 'cccUnrated'",
  ).describe("The video's Consejo de Calificación Cinematográfica (Chile) rating."),
  'cceRating?': type(
    "'cceUnspecified' | 'cceM4' | 'cceM6' | 'cceM12' | 'cceM16' | 'cceM18' | 'cceUnrated' | 'cceM14'",
  ).describe("The video's rating from Portugal's Comissão de Classificação de Espect´culos."),
  'chfilmRating?': type(
    "'chfilmUnspecified' | 'chfilm0' | 'chfilm6' | 'chfilm12' | 'chfilm16' | 'chfilm18' | 'chfilmUnrated'",
  ).describe("The video's rating in Switzerland."),
  'chvrsRating?': type(
    "'chvrsUnspecified' | 'chvrsG' | 'chvrsPg' | 'chvrs14a' | 'chvrs18a' | 'chvrsR' | 'chvrsE' | 'chvrsUnrated'",
  ).describe("The video's Canadian Home Video Rating System (CHVRS) rating."),
  'cicfRating?': type(
    "'cicfUnspecified' | 'cicfE' | 'cicfKtEa' | 'cicfKntEna' | 'cicfUnrated'",
  ).describe("The video's rating from the Commission de Contrôle des Films (Belgium)."),
  'cnaRating?': type(
    "'cnaUnspecified' | 'cnaAp' | 'cna12' | 'cna15' | 'cna18' | 'cna18plus' | 'cnaUnrated'",
  ).describe("The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA)."),
  'cncRating?': type(
    "'cncUnspecified' | 'cncT' | 'cnc10' | 'cnc12' | 'cnc16' | 'cnc18' | 'cncE' | 'cncInterdiction' | 'cncUnrated'",
  ).describe('Rating system in France - Commission de classification cinematographique'),
  'csaRating?': type(
    "'csaUnspecified' | 'csaT' | 'csa10' | 'csa12' | 'csa16' | 'csa18' | 'csaInterdiction' | 'csaUnrated'",
  ).describe(
    "The video's rating from France's Conseil supérieur de l’audiovisuel, which rates broadcast content.",
  ),
  'cscfRating?': type(
    "'cscfUnspecified' | 'cscfAl' | 'cscfA' | 'cscf6' | 'cscf9' | 'cscf12' | 'cscf16' | 'cscf18' | 'cscfUnrated'",
  ).describe(
    "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
  ),
  'czfilmRating?': type(
    "'czfilmUnspecified' | 'czfilmU' | 'czfilm12' | 'czfilm14' | 'czfilm18' | 'czfilmUnrated'",
  ).describe("The video's rating in the Czech Republic."),
  'djctqRating?': type
    .enumerated(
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
    )
    .describe(
      "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCQT - Brazil) rating.",
    ),
  'djctqRatingReasons?': type(
    "'djctqRatingReasonUnspecified' | 'djctqViolence' | 'djctqExtremeViolence' | 'djctqSexualContent' | 'djctqNudity' | 'djctqSex' | 'djctqExplicitSex' | 'djctqDrugs' | 'djctqLegalDrugs' | 'djctqIllegalDrugs' | 'djctqInappropriateLanguage' | 'djctqCriminalActs' | 'djctqImpactingContent'",
  )
    .array()
    .describe('Reasons that explain why the video received its DJCQT (Brazil) rating.'),
  'ecbmctRating?': type(
    "'ecbmctUnspecified' | 'ecbmctG' | 'ecbmct7a' | 'ecbmct7plus' | 'ecbmct13a' | 'ecbmct13plus' | 'ecbmct15a' | 'ecbmct15plus' | 'ecbmct18plus' | 'ecbmctUnrated'",
  ).describe(
    'Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism',
  ),
  'eefilmRating?': type(
    "'eefilmUnspecified' | 'eefilmPere' | 'eefilmL' | 'eefilmMs6' | 'eefilmK6' | 'eefilmMs12' | 'eefilmK12' | 'eefilmK14' | 'eefilmK16' | 'eefilmUnrated'",
  ).describe("The video's rating in Estonia."),
  'egfilmRating?': type(
    "'egfilmUnspecified' | 'egfilmGn' | 'egfilm18' | 'egfilmBn' | 'egfilmUnrated'",
  ).describe("The video's rating in Egypt."),
  'eirinRating?': type(
    "'eirinUnspecified' | 'eirinG' | 'eirinPg12' | 'eirinR15plus' | 'eirinR18plus' | 'eirinUnrated'",
  ).describe("The video's Eirin (映倫) rating. Eirin is the Japanese rating system."),
  'fcbmRating?': type(
    "'fcbmUnspecified' | 'fcbmU' | 'fcbmPg13' | 'fcbmP13' | 'fcbm18' | 'fcbm18sx' | 'fcbm18pa' | 'fcbm18sg' | 'fcbm18pl' | 'fcbmUnrated'",
  ).describe("The video's rating from Malaysia's Film Censorship Board."),
  'fcoRating?': type(
    "'fcoUnspecified' | 'fcoI' | 'fcoIia' | 'fcoIib' | 'fcoIi' | 'fcoIii' | 'fcoUnrated'",
  ).describe(
    "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
  ),
  'fmocRating?': type(
    "'fmocUnspecified' | 'fmocU' | 'fmoc10' | 'fmoc12' | 'fmoc16' | 'fmoc18' | 'fmocE' | 'fmocUnrated'",
  ).describe(
    'This property has been deprecated. Use the contentDetails.contentRating.cncRating instead.',
  ),
  'fpbRating?': type(
    "'fpbUnspecified' | 'fpbA' | 'fpbPg' | 'fpb79Pg' | 'fpb1012Pg' | 'fpb13' | 'fpb16' | 'fpb18' | 'fpbX18' | 'fpbXx' | 'fpbUnrated' | 'fpb10'",
  ).describe("The video's rating from South Africa's Film and Publication Board."),
  'fpbRatingReasons?': type(
    "'fpbRatingReasonUnspecified' | 'fpbBlasphemy' | 'fpbLanguage' | 'fpbNudity' | 'fpbPrejudice' | 'fpbSex' | 'fpbViolence' | 'fpbDrugs' | 'fpbSexualViolence' | 'fpbHorror' | 'fpbCriminalTechniques' | 'fpbImitativeActsTechniques'",
  )
    .array()
    .describe('Reasons that explain why the video received its FPB (South Africa) rating.'),
  'fskRating?': type(
    "'fskUnspecified' | 'fsk0' | 'fsk6' | 'fsk12' | 'fsk16' | 'fsk18' | 'fskUnrated'",
  ).describe("The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating."),
  'grfilmRating?': type(
    "'grfilmUnspecified' | 'grfilmK' | 'grfilmE' | 'grfilmK12' | 'grfilmK13' | 'grfilmK15' | 'grfilmK17' | 'grfilmK18' | 'grfilmUnrated'",
  ).describe("The video's rating in Greece."),
  'icaaRating?': type(
    "'icaaUnspecified' | 'icaaApta' | 'icaa7' | 'icaa12' | 'icaa13' | 'icaa16' | 'icaa18' | 'icaaX' | 'icaaUnrated'",
  ).describe(
    "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
  ),
  'ifcoRating?': type(
    "'ifcoUnspecified' | 'ifcoG' | 'ifcoPg' | 'ifco12' | 'ifco12a' | 'ifco15' | 'ifco15a' | 'ifco16' | 'ifco18' | 'ifcoUnrated'",
  ).describe(
    "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the IFCO website for more information.",
  ),
  'ilfilmRating?': type(
    "'ilfilmUnspecified' | 'ilfilmAa' | 'ilfilm12' | 'ilfilm14' | 'ilfilm16' | 'ilfilm18' | 'ilfilmUnrated'",
  ).describe("The video's rating in Israel."),
  'incaaRating?': type(
    "'incaaUnspecified' | 'incaaAtp' | 'incaaSam13' | 'incaaSam16' | 'incaaSam18' | 'incaaC' | 'incaaUnrated'",
  ).describe(
    "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
  ),
  'kfcbRating?': type(
    "'kfcbUnspecified' | 'kfcbG' | 'kfcbPg' | 'kfcb16plus' | 'kfcbR' | 'kfcbUnrated'",
  ).describe("The video's rating from the Kenya Film Classification Board."),
  'kijkwijzerRating?': type(
    "'kijkwijzerUnspecified' | 'kijkwijzerAl' | 'kijkwijzer6' | 'kijkwijzer9' | 'kijkwijzer12' | 'kijkwijzer16' | 'kijkwijzer18' | 'kijkwijzerUnrated'",
  ).describe(
    "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
  ),
  'kmrbRating?': type(
    "'kmrbUnspecified' | 'kmrbAll' | 'kmrb12plus' | 'kmrb15plus' | 'kmrbTeenr' | 'kmrbR' | 'kmrbUnrated'",
  ).describe(
    "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
  ),
  'lsfRating?': type(
    "'lsfUnspecified' | 'lsfSu' | 'lsfA' | 'lsfBo' | 'lsf13' | 'lsfR' | 'lsf17' | 'lsfD' | 'lsf21' | 'lsfUnrated'",
  ).describe("The video's rating from Indonesia's Lembaga Sensor Film."),
  'mccaaRating?': type(
    "'mccaaUnspecified' | 'mccaaU' | 'mccaaPg' | 'mccaa12a' | 'mccaa12' | 'mccaa14' | 'mccaa15' | 'mccaa16' | 'mccaa18' | 'mccaaUnrated'",
  ).describe("The video's rating from Malta's Film Age-Classification Board."),
  'mccypRating?': type(
    "'mccypUnspecified' | 'mccypA' | 'mccyp7' | 'mccyp11' | 'mccyp15' | 'mccypUnrated'",
  ).describe(
    "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
  ),
  'mcstRating?': type(
    "'mcstUnspecified' | 'mcstP' | 'mcst0' | 'mcstC13' | 'mcstC16' | 'mcst16plus' | 'mcstC18' | 'mcstGPg' | 'mcstUnrated'",
  ).describe("The video's rating system for Vietnam - MCST"),
  'mdaRating?': type(
    "'mdaUnspecified' | 'mdaG' | 'mdaPg' | 'mdaPg13' | 'mdaNc16' | 'mdaM18' | 'mdaR21' | 'mdaUnrated'",
  ).describe(
    "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, it's Board of Film Censors (BFC).",
  ),
  'medietilsynetRating?': type(
    "'medietilsynetUnspecified' | 'medietilsynetA' | 'medietilsynet6' | 'medietilsynet7' | 'medietilsynet9' | 'medietilsynet11' | 'medietilsynet12' | 'medietilsynet15' | 'medietilsynet18' | 'medietilsynetUnrated'",
  ).describe("The video's rating from Medietilsynet, the Norwegian Media Authority."),
  'mekuRating?': type(
    "'mekuUnspecified' | 'mekuS' | 'meku7' | 'meku12' | 'meku16' | 'meku18' | 'mekuUnrated'",
  ).describe(
    "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
  ),
  'menaMpaaRating?': type(
    "'menaMpaaUnspecified' | 'menaMpaaG' | 'menaMpaaPg' | 'menaMpaaPg13' | 'menaMpaaR' | 'menaMpaaUnrated'",
  ).describe(
    'The rating system for MENA countries, a clone of MPAA. It is needed to prevent titles go live w/o additional QC check, since some of them can be inappropriate for the countries at all. See b/33408548 for more details.',
  ),
  'mibacRating?': type(
    "'mibacUnspecified' | 'mibacT' | 'mibacVap' | 'mibacVm6' | 'mibacVm12' | 'mibacVm14' | 'mibacVm16' | 'mibacVm18' | 'mibacUnrated'",
  ).describe(
    "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
  ),
  'mocRating?': type(
    "'mocUnspecified' | 'mocE' | 'mocT' | 'moc7' | 'moc12' | 'moc15' | 'moc18' | 'mocX' | 'mocBanned' | 'mocUnrated'",
  ).describe("The video's Ministerio de Cultura (Colombia) rating."),
  'moctwRating?': type(
    "'moctwUnspecified' | 'moctwG' | 'moctwP' | 'moctwPg' | 'moctwR' | 'moctwUnrated' | 'moctwR12' | 'moctwR15'",
  ).describe("The video's rating from Taiwan's Ministry of Culture (文化部)."),
  'mpaaRating?': type(
    "'mpaaUnspecified' | 'mpaaG' | 'mpaaPg' | 'mpaaPg13' | 'mpaaR' | 'mpaaNc17' | 'mpaaX' | 'mpaaUnrated'",
  ).describe("The video's Motion Picture Association of America (MPAA) rating."),
  'mpaatRating?': type("'mpaatUnspecified' | 'mpaatGb' | 'mpaatRb'").describe(
    'The rating system for trailer, DVD, and Ad in the US. See http://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html.',
  ),
  'mtrcbRating?': type(
    "'mtrcbUnspecified' | 'mtrcbG' | 'mtrcbPg' | 'mtrcbR13' | 'mtrcbR16' | 'mtrcbR18' | 'mtrcbX' | 'mtrcbUnrated'",
  ).describe(
    "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
  ),
  'nbcRating?': type(
    "'nbcUnspecified' | 'nbcG' | 'nbcPg' | 'nbc12plus' | 'nbc15plus' | 'nbc18plus' | 'nbc18plusr' | 'nbcPu' | 'nbcUnrated'",
  ).describe("The video's rating from the Maldives National Bureau of Classification."),
  'nbcplRating?': type(
    "'nbcplUnspecified' | 'nbcplI' | 'nbcplIi' | 'nbcplIii' | 'nbcplIv' | 'nbcpl18plus' | 'nbcplUnrated'",
  ).describe("The video's rating in Poland."),
  'nfrcRating?': type(
    "'nfrcUnspecified' | 'nfrcA' | 'nfrcB' | 'nfrcC' | 'nfrcD' | 'nfrcX' | 'nfrcUnrated'",
  ).describe("The video's rating from the Bulgarian National Film Center."),
  'nfvcbRating?': type(
    "'nfvcbUnspecified' | 'nfvcbG' | 'nfvcbPg' | 'nfvcb12' | 'nfvcb12a' | 'nfvcb15' | 'nfvcb18' | 'nfvcbRe' | 'nfvcbUnrated'",
  ).describe("The video's rating from Nigeria's National Film and Video Censors Board."),
  'nkclvRating?': type(
    "'nkclvUnspecified' | 'nkclvU' | 'nkclv7plus' | 'nkclv12plus' | 'nkclv16plus' | 'nkclv18plus' | 'nkclvUnrated'",
  ).describe(
    "The video's rating from the Nacionãlais Kino centrs (National Film Centre of Latvia).",
  ),
  'nmcRating?': type(
    "'nmcUnspecified' | 'nmcG' | 'nmcPg' | 'nmcPg13' | 'nmcPg15' | 'nmc15plus' | 'nmc18plus' | 'nmc18tc' | 'nmcUnrated'",
  ).describe('The National Media Council ratings system for United Arab Emirates.'),
  'oflcRating?': type(
    "'oflcUnspecified' | 'oflcG' | 'oflcPg' | 'oflcM' | 'oflcR13' | 'oflcR15' | 'oflcR16' | 'oflcR18' | 'oflcUnrated' | 'oflcRp13' | 'oflcRp16' | 'oflcRp18'",
  ).describe(
    "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
  ),
  'pefilmRating?': type(
    "'pefilmUnspecified' | 'pefilmPt' | 'pefilmPg' | 'pefilm14' | 'pefilm18' | 'pefilmUnrated'",
  ).describe("The video's rating in Peru."),
  'rcnofRating?': type(
    "'rcnofUnspecified' | 'rcnofI' | 'rcnofIi' | 'rcnofIii' | 'rcnofIv' | 'rcnofV' | 'rcnofVi' | 'rcnofUnrated'",
  ).describe(
    "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
  ),
  'resorteviolenciaRating?': type(
    "'resorteviolenciaUnspecified' | 'resorteviolenciaA' | 'resorteviolenciaB' | 'resorteviolenciaC' | 'resorteviolenciaD' | 'resorteviolenciaE' | 'resorteviolenciaUnrated'",
  ).describe("The video's rating in Venezuela."),
  'rtcRating?': type(
    "'rtcUnspecified' | 'rtcAa' | 'rtcA' | 'rtcB' | 'rtcB15' | 'rtcC' | 'rtcD' | 'rtcUnrated'",
  ).describe(
    "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
  ),
  'rteRating?': type(
    "'rteUnspecified' | 'rteGa' | 'rteCh' | 'rtePs' | 'rteMa' | 'rteUnrated'",
  ).describe("The video's rating from Ireland's Raidió Teilifís Éireann."),
  'russiaRating?': type(
    "'russiaUnspecified' | 'russia0' | 'russia6' | 'russia12' | 'russia16' | 'russia18' | 'russiaUnrated'",
  ).describe(
    "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
  ),
  'skfilmRating?': type(
    "'skfilmUnspecified' | 'skfilmG' | 'skfilmP2' | 'skfilmP5' | 'skfilmP8' | 'skfilmUnrated'",
  ).describe("The video's rating in Slovakia."),
  'smaisRating?': type(
    "'smaisUnspecified' | 'smaisL' | 'smais7' | 'smais12' | 'smais14' | 'smais16' | 'smais18' | 'smaisUnrated'",
  ).describe("The video's rating in Iceland."),
  'smsaRating?': type(
    "'smsaUnspecified' | 'smsaA' | 'smsa7' | 'smsa11' | 'smsa15' | 'smsaUnrated'",
  ).describe("The video's rating from Statens medieråd (Sweden's National Media Council)."),
  'tvpgRating?': type(
    "'tvpgUnspecified' | 'tvpgY' | 'tvpgY7' | 'tvpgY7Fv' | 'tvpgG' | 'tvpgPg' | 'pg14' | 'tvpgMa' | 'tvpgUnrated'",
  ).describe("The video's TV Parental Guidelines (TVPG) rating."),
  'ytRating?': type("'ytUnspecified' | 'ytAgeRestricted'").describe(
    'A rating that YouTube uses to identify age-restricted content.',
  ),
}).describe(
  'Ratings schemes. The country-specific ratings are mostly for movies and shows. LINT.IfChange',
)

export type ContentRating = typeof ContentRatingSchema.infer

export const CuepointSchema = type({
  'cueType?': "'cueTypeUnspecified' | 'cueTypeAd'",
  'durationSecs?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The duration of this cuepoint.',
  ),
  'etag?': 'string',
  'id?': type('string').describe('The identifier for cuepoint resource.'),
  'insertionOffsetTimeMs?': type('string').describe(
    'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
  ),
  'walltimeMs?': type('string').describe(
    'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
  ),
}).describe(
  'Note that there may be a 5-second end-point resolution issue. For instance, if a cuepoint comes in for 22:03:27, we may stuff the cuepoint into 22:03:25 or 22:03:30, depending. This is an artifact of HLS.',
)

export type Cuepoint = typeof CuepointSchema.infer

export const CuepointScheduleSchema = type({
  'enabled?': type('boolean').describe(
    'This field is semantically required. If it is set false or not set, other fields in this message will be ignored.',
  ),
  'pauseAdsUntil?': type('string').describe(
    'If set, automatic cuepoint insertion is paused until this timestamp ("No Ad Zone"). The value is specified in ISO 8601 format.',
  ),
  'repeatIntervalSecs?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Interval frequency in seconds that api uses to insert cuepoints automatically.'),
  'scheduleStrategy?': type(
    "'scheduleStrategyUnspecified' | 'concurrent' | 'nonConcurrent'",
  ).describe('The strategy to use when scheduling cuepoints.'),
}).describe('Schedule to insert cuepoints into a broadcast by ads automator.')

export type CuepointSchedule = typeof CuepointScheduleSchema.infer

export const GeoPointSchema = type({
  'altitude?': type('number').describe('Altitude above the reference ellipsoid, in meters.'),
  'latitude?': type('number').describe('Latitude in degrees.'),
  'longitude?': type('number').describe('Longitude in degrees.'),
}).describe('Geographical coordinates of a point, in WGS84.')

export type GeoPoint = typeof GeoPointSchema.infer

export const I18nLanguageSnippetSchema = type({
  'hl?': type('string').describe('A short BCP-47 code that uniquely identifies a language.'),
  'name?': type('string').describe(
    'The human-readable name of the language in the language itself.',
  ),
}).describe('Basic details about an i18n language, such as language code and human-readable name.')

export type I18nLanguageSnippet = typeof I18nLanguageSnippetSchema.infer

export const I18nLanguageSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the i18n language.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguage".',
  ),
  'snippet?': I18nLanguageSnippetSchema.describe(
    'The snippet object contains basic details about the i18n language, such as language code and human-readable name.',
  ),
}).describe('An *i18nLanguage* resource identifies a UI language currently supported by YouTube.')

export type I18nLanguage = typeof I18nLanguageSchema.infer

export const I18nLanguageListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(I18nLanguageSchema)
    .array()
    .describe(
      'A list of supported i18n languages. In this map, the i18n language ID is the map key, and its value is the corresponding i18nLanguage resource.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguageListResponse".',
  ),
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type I18nLanguageListResponse = typeof I18nLanguageListResponseSchema.infer

export const I18nRegionSnippetSchema = type({
  'gl?': type('string').describe('The region code as a 2-letter ISO country code.'),
  'name?': type('string').describe('The human-readable name of the region.'),
}).describe('Basic details about an i18n region, such as region code and human-readable name.')

export type I18nRegionSnippet = typeof I18nRegionSnippetSchema.infer

export const I18nRegionSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube uses to uniquely identify the i18n region.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegion".',
  ),
  'snippet?': I18nRegionSnippetSchema.describe(
    'The snippet object contains basic details about the i18n region, such as region code and human-readable name.',
  ),
}).describe('A *i18nRegion* resource identifies a region where YouTube is available.')

export type I18nRegion = typeof I18nRegionSchema.infer

export const I18nRegionListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(I18nRegionSchema)
    .array()
    .describe(
      'A list of regions where YouTube is available. In this map, the i18n region ID is the map key, and its value is the corresponding i18nRegion resource.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegionListResponse".',
  ),
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type I18nRegionListResponse = typeof I18nRegionListResponseSchema.infer

export const InvideoPositionSchema = type({
  'cornerPosition?': type("'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'").describe(
    'Describes in which corner of the video the visual widget will appear.',
  ),
  'type?': type("'corner'").describe('Defines the position type.'),
}).describe(
  'Describes the spatial position of a visual widget inside a video. It is a union of various position types, out of which only will be set one.',
)

export type InvideoPosition = typeof InvideoPositionSchema.infer

export const InvideoTimingSchema = type({
  'durationMs?': type('string').describe(
    'Defines the duration in milliseconds for which the promotion should be displayed. If missing, the client should use the default.',
  ),
  'offsetMs?': type('string').describe(
    'Defines the time at which the promotion will appear. Depending on the value of type the value of the offsetMs field will represent a time offset from the start or from the end of the video, expressed in milliseconds.',
  ),
  'type?': type("'offsetFromStart' | 'offsetFromEnd'").describe(
    'Describes a timing type. If the value is offsetFromStart, then the offsetMs field represents an offset from the start of the video. If the value is offsetFromEnd, then the offsetMs field represents an offset from the end of the video.',
  ),
}).describe('Describes a temporal position of a visual widget inside a video.')

export type InvideoTiming = typeof InvideoTimingSchema.infer

export const InvideoBrandingSchema = type({
  'imageBytes?': type('string').describe(
    'The bytes the uploaded image. Only used in api to youtube communication.',
  ),
  'imageUrl?': type('string').describe(
    'The url of the uploaded image. Only used in apiary to api communication.',
  ),
  'position?': InvideoPositionSchema.describe(
    'The spatial position within the video where the branding watermark will be displayed.',
  ),
  'targetChannelId?': type('string').describe(
    'The channel to which this branding links. If not present it defaults to the current channel.',
  ),
  'timing?': InvideoTimingSchema.describe(
    'The temporal position within the video where watermark will be displayed.',
  ),
}).describe('LINT.IfChange Describes an invideo branding.')

export type InvideoBranding = typeof InvideoBrandingSchema.infer

export const LevelDetailsSchema = type({
  'displayName?': type('string').describe(
    'The name that should be used when referring to this level.',
  ),
})

export type LevelDetails = typeof LevelDetailsSchema.infer

export const MonitorStreamInfoSchema = type({
  'broadcastStreamDelayMs?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'If you have set the enableMonitorStream property to true, then this property determines the length of the live broadcast delay.',
  ),
  'embedHtml?': type('string').describe(
    'HTML code that embeds a player that plays the monitor stream.',
  ),
  'enableMonitorStream?': type('boolean').describe(
    "This value determines whether the monitor stream is enabled for the broadcast. If the monitor stream is enabled, then YouTube will broadcast the event content on a special stream intended only for the broadcaster's consumption. The broadcaster can use the stream to review the event content and also to identify the optimal times to insert cuepoints. You need to set this value to true if you intend to have a broadcast delay for your event. *Note:* This property cannot be updated once the broadcast is in the testing or live state.",
  ),
}).describe('Settings and Info of the monitor stream')

export type MonitorStreamInfo = typeof MonitorStreamInfoSchema.infer

export const LiveBroadcastContentDetailsSchema = type({
  'boundStreamId?': type('string').describe(
    'This value uniquely identifies the live stream bound to the broadcast.',
  ),
  'boundStreamLastUpdateTimeMs?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time that the live stream referenced by boundStreamId was last updated.',
  ),
  'closedCaptionsType?':
    "'closedCaptionsTypeUnspecified' | 'closedCaptionsDisabled' | 'closedCaptionsHttpPost' | 'closedCaptionsEmbedded'",
  'enableAutoStart?': type('boolean').describe(
    'This setting indicates whether auto start is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
  ),
  'enableAutoStop?': type('boolean').describe(
    'This setting indicates whether auto stop is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
  ),
  'enableClosedCaptions?': type('boolean').describe(
    'This setting indicates whether HTTP POST closed captioning is enabled for this broadcast. The ingestion URL of the closed captions is returned through the liveStreams API. This is mutually exclusive with using the closed_captions_type property, and is equivalent to setting closed_captions_type to CLOSED_CAPTIONS_HTTP_POST.',
  ),
  'enableContentEncryption?': type('boolean').describe(
    'This setting indicates whether YouTube should enable content encryption for the broadcast.',
  ),
  'enableDvr?': type('boolean').describe(
    "This setting determines whether viewers can access DVR controls while watching the video. DVR controls enable the viewer to control the video playback experience by pausing, rewinding, or fast forwarding content. The default value for this property is true. *Important:* You must set the value to true and also set the enableArchive property's value to true if you want to make playback available immediately after the broadcast ends.",
  ),
  'enableEmbed?': type('boolean').describe(
    'This setting indicates whether the broadcast video can be played in an embedded player. If you choose to archive the video (using the enableArchive property), this setting will also apply to the archived video.',
  ),
  'enableLowLatency?': type('boolean').describe(
    'Indicates whether this broadcast has low latency enabled.',
  ),
  'latencyPreference?': type(
    "'latencyPreferenceUnspecified' | 'normal' | 'low' | 'ultraLow'",
  ).describe(
    'If both this and enable_low_latency are set, they must match. LATENCY_NORMAL should match enable_low_latency=false LATENCY_LOW should match enable_low_latency=true LATENCY_ULTRA_LOW should have enable_low_latency omitted.',
  ),
  'mesh?': type('string').describe(
    'The mesh for projecting the video if projection is mesh. The mesh value must be a UTF-8 string containing the base-64 encoding of 3D mesh data that follows the Spherical Video V2 RFC specification for an mshp box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.',
  ),
  'monitorStream?': MonitorStreamInfoSchema.describe(
    'The monitorStream object contains information about the monitor stream, which the broadcaster can use to review the event content before the broadcast stream is shown publicly.',
  ),
  'projection?': type("'projectionUnspecified' | 'rectangular' | '360' | 'mesh'").describe(
    'The projection format of this broadcast. This defaults to rectangular.',
  ),
  'recordFromStart?': type('boolean').describe(
    "Automatically start recording after the event goes live. The default value for this property is true. *Important:* You must also set the enableDvr property's value to true if you want the playback to be available immediately after the broadcast ends. If you set this property's value to true but do not also set the enableDvr property to true, there may be a delay of around one day before the archived video will be available for playback.",
  ),
  'startWithSlate?': type('boolean').describe(
    "This setting indicates whether the broadcast should automatically begin with an in-stream slate when you update the broadcast's status to live. After updating the status, you then need to send a liveCuepoints.insert request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
  ),
  'stereoLayout?': type("'stereoLayoutUnspecified' | 'mono' | 'leftRight' | 'topBottom'").describe(
    'The 3D stereo layout of this broadcast. This defaults to mono.',
  ),
}).describe('Detailed settings of a broadcast.')

export type LiveBroadcastContentDetails = typeof LiveBroadcastContentDetailsSchema.infer

export const LiveBroadcastMonetizationDetailsSchema = type({
  'cuepointSchedule?': CuepointScheduleSchema,
}).describe('Monetization settings of a broadcast.')

export type LiveBroadcastMonetizationDetails = typeof LiveBroadcastMonetizationDetailsSchema.infer

export const LiveBroadcastSnippetSchema = type({
  'actualEndTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
  ),
  'actualStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
  ),
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.',
  ),
  'description?': type('string').describe(
    "The broadcast's description. As with the title, you can set this field by modifying the broadcast resource or by setting the description field of the corresponding video resource.",
  ),
  'isDefaultBroadcast?': type('boolean').describe(
    'Indicates whether this broadcast is the default broadcast. Internal only.',
  ),
  'liveChatId?': type('string').describe('The id of the live chat for this broadcast.'),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
  ),
  'scheduledEndTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the broadcast is scheduled to end.'),
  'scheduledStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the broadcast is scheduled to start.'),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the broadcast. For each nested object in this object, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
  ),
  'title?': type('string').describe(
    "The broadcast's title. Note that the broadcast represents exactly one YouTube video. You can set this field by modifying the broadcast resource or by setting the title field of the corresponding video resource.",
  ),
}).describe('Basic broadcast information.')

export type LiveBroadcastSnippet = typeof LiveBroadcastSnippetSchema.infer

export const LiveBroadcastStatisticsSchema = type({
  'concurrentViewers?': type('string').describe(
    'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
  ),
}).describe(
  'Statistics about the live broadcast. These represent a snapshot of the values at the time of the request. Statistics are only returned for live broadcasts.',
)

export type LiveBroadcastStatistics = typeof LiveBroadcastStatisticsSchema.infer

export const LiveBroadcastStatusSchema = type({
  'lifeCycleStatus?': type(
    "'lifeCycleStatusUnspecified' | 'created' | 'ready' | 'testing' | 'live' | 'complete' | 'revoked' | 'testStarting' | 'liveStarting'",
  ).describe(
    "The broadcast's status. The status can be updated using the API's liveBroadcasts.transition method.",
  ),
  'liveBroadcastPriority?': type(
    "'liveBroadcastPriorityUnspecified' | 'low' | 'normal' | 'high'",
  ).describe('Priority of the live broadcast event (internal state).'),
  'madeForKids?': type('boolean').describe(
    'Whether the broadcast is made for kids or not, decided by YouTube instead of the creator. This field is read only.',
  ),
  'privacyStatus?': type("'public' | 'unlisted' | 'private'").describe(
    "The broadcast's privacy status. Note that the broadcast represents exactly one YouTube video, so the privacy settings are identical to those supported for videos. In addition, you can set this field by modifying the broadcast resource or by setting the privacyStatus field of the corresponding video resource.",
  ),
  'recordingStatus?': type(
    "'liveBroadcastRecordingStatusUnspecified' | 'notRecording' | 'recording' | 'recorded'",
  ).describe("The broadcast's recording status."),
  'selfDeclaredMadeForKids?': type('boolean').describe(
    'This field will be set to True if the creator declares the broadcast to be kids only: go/live-cw-work.',
  ),
}).describe('Live broadcast state.')

export type LiveBroadcastStatus = typeof LiveBroadcastStatusSchema.infer

export const LiveBroadcastSchema = type({
  'contentDetails?': LiveBroadcastContentDetailsSchema.describe(
    "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
  ),
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube assigns to uniquely identify the broadcast.'),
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
}).describe(
  'A *liveBroadcast* resource represents an event that will be streamed, via live video, on YouTube.',
)

export type LiveBroadcast = typeof LiveBroadcastSchema.infer

export const LiveBroadcastListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(LiveBroadcastSchema)
    .array()
    .describe('A list of broadcasts that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcastListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type LiveBroadcastListResponse = typeof LiveBroadcastListResponseSchema.infer

export const LiveChatBanSnippetSchema = type({
  'banDurationSeconds?': type('string').describe(
    'The duration of a ban, only filled if the ban has type TEMPORARY.',
  ),
  'bannedUserDetails?': ChannelProfileDetailsSchema,
  'liveChatId?': type('string').describe('The chat this ban is pertinent to.'),
  'type?': type("'liveChatBanTypeUnspecified' | 'permanent' | 'temporary'").describe(
    'The type of ban.',
  ),
})

export type LiveChatBanSnippet = typeof LiveChatBanSnippetSchema.infer

export const LiveChatBanSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube assigns to uniquely identify the ban.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
  ),
  'snippet?': LiveChatBanSnippetSchema.describe(
    'The `snippet` object contains basic details about the ban.',
  ),
}).describe('A `__liveChatBan__` resource represents a ban for a YouTube live chat.')

export type LiveChatBan = typeof LiveChatBanSchema.infer

export const LiveChatFanFundingEventDetailsSchema = type({
  'amountDisplayString?': type('string').describe(
    'A rendered string that displays the fund amount and currency to the user.',
  ),
  'amountMicros?': type('string').describe('The amount of the fund.'),
  'currency?': type('string').describe('The currency in which the fund was made.'),
  'userComment?': type('string').describe(
    'The comment added by the user to this fan funding event.',
  ),
})

export type LiveChatFanFundingEventDetails = typeof LiveChatFanFundingEventDetailsSchema.infer

export const LiveChatGiftMembershipReceivedDetailsSchema = type({
  'associatedMembershipGiftingMessageId?': type('string').describe(
    "The ID of the membership gifting message that is related to this gift membership. This ID will always refer to a message whose type is 'membershipGiftingEvent'.",
  ),
  'gifterChannelId?': type('string').describe(
    'The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.',
  ),
  'memberLevelName?': type('string').describe(
    "The name of the Level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
  ),
})

export type LiveChatGiftMembershipReceivedDetails =
  typeof LiveChatGiftMembershipReceivedDetailsSchema.infer

export const LiveChatMemberMilestoneChatDetailsSchema = type({
  'memberLevelName?': type('string').describe(
    "The name of the Level at which the viever is a member. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
  ),
  'memberMonth?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The total amount of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months as is being displayed to YouTube users.',
  ),
  'userComment?': type('string').describe(
    'The comment added by the member to this Member Milestone Chat. This field is empty for messages without a comment from the member.',
  ),
})

export type LiveChatMemberMilestoneChatDetails =
  typeof LiveChatMemberMilestoneChatDetailsSchema.infer

export const LiveChatMembershipGiftingDetailsSchema = type({
  'giftMembershipsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of gift memberships purchased by the user.'),
  'giftMembershipsLevelName?': type('string').describe(
    "The name of the level of the gift memberships purchased by the user. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
  ),
})

export type LiveChatMembershipGiftingDetails = typeof LiveChatMembershipGiftingDetailsSchema.infer

export const LiveChatMessageAuthorDetailsSchema = type({
  'channelId?': type('string').describe('The YouTube channel ID.'),
  'channelUrl?': type('string').describe("The channel's URL."),
  'displayName?': type('string').describe("The channel's display name."),
  'isChatModerator?': type('boolean').describe(
    'Whether the author is a moderator of the live chat.',
  ),
  'isChatOwner?': type('boolean').describe('Whether the author is the owner of the live chat.'),
  'isChatSponsor?': type('boolean').describe('Whether the author is a sponsor of the live chat.'),
  'isVerified?': type('boolean').describe(
    "Whether the author's identity has been verified by YouTube.",
  ),
  'profileImageUrl?': type('string').describe("The channels's avatar URL."),
})

export type LiveChatMessageAuthorDetails = typeof LiveChatMessageAuthorDetailsSchema.infer

export const LiveChatMessageDeletedDetailsSchema = type({ 'deletedMessageId?': 'string' })

export type LiveChatMessageDeletedDetails = typeof LiveChatMessageDeletedDetailsSchema.infer

export const LiveChatMessageRetractedDetailsSchema = type({ 'retractedMessageId?': 'string' })

export type LiveChatMessageRetractedDetails = typeof LiveChatMessageRetractedDetailsSchema.infer

export const LiveChatNewSponsorDetailsSchema = type({
  'isUpgrade?': type('boolean').describe(
    'If the viewer just had upgraded from a lower level. For viewers that were not members at the time of purchase, this field is false.',
  ),
  'memberLevelName?': type('string').describe(
    "The name of the Level that the viewer just had joined. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
  ),
})

export type LiveChatNewSponsorDetails = typeof LiveChatNewSponsorDetailsSchema.infer

export const LiveChatPollDetailsPollMetadataPollOptionSchema = type({
  'optionText?': 'string',
  'tally?': 'string',
})

export type LiveChatPollDetailsPollMetadataPollOption =
  typeof LiveChatPollDetailsPollMetadataPollOptionSchema.infer

export const LiveChatPollDetailsPollMetadataSchema = type({
  'options?': type(LiveChatPollDetailsPollMetadataPollOptionSchema)
    .array()
    .describe('The options will be returned in the order that is displayed in 1P'),
  'questionText?': 'string',
})

export type LiveChatPollDetailsPollMetadata = typeof LiveChatPollDetailsPollMetadataSchema.infer

export const LiveChatPollDetailsSchema = type({
  'metadata?': LiveChatPollDetailsPollMetadataSchema,
  'status?': "'unknown' | 'active' | 'closed'",
})

export type LiveChatPollDetails = typeof LiveChatPollDetailsSchema.infer

export const LiveChatSuperChatDetailsSchema = type({
  'amountDisplayString?': type('string').describe(
    'A rendered string that displays the fund amount and currency to the user.',
  ),
  'amountMicros?': type('string').describe(
    'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
  ),
  'currency?': type('string').describe('The currency in which the purchase was made.'),
  'tier?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
  ),
  'userComment?': type('string').describe(
    'The comment added by the user to this Super Chat event.',
  ),
})

export type LiveChatSuperChatDetails = typeof LiveChatSuperChatDetailsSchema.infer

export const SuperStickerMetadataSchema = type({
  'altText?': type('string').describe(
    'Internationalized alt text that describes the sticker image and any animation associated with it.',
  ),
  'altTextLanguage?': type('string').describe(
    'Specifies the localization language in which the alt text is returned.',
  ),
  'stickerId?': type('string').describe(
    'Unique identifier of the Super Sticker. This is a shorter form of the alt_text that includes pack name and a recognizable characteristic of the sticker.',
  ),
})

export type SuperStickerMetadata = typeof SuperStickerMetadataSchema.infer

export const LiveChatSuperStickerDetailsSchema = type({
  'amountDisplayString?': type('string').describe(
    'A rendered string that displays the fund amount and currency to the user.',
  ),
  'amountMicros?': type('string').describe(
    'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
  ),
  'currency?': type('string').describe('The currency in which the purchase was made.'),
  'superStickerMetadata?': SuperStickerMetadataSchema.describe(
    'Information about the Super Sticker.',
  ),
  'tier?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
  ),
})

export type LiveChatSuperStickerDetails = typeof LiveChatSuperStickerDetailsSchema.infer

export const LiveChatTextMessageDetailsSchema = type({
  'messageText?': type('string').describe("The user's message."),
})

export type LiveChatTextMessageDetails = typeof LiveChatTextMessageDetailsSchema.infer

export const LiveChatUserBannedMessageDetailsSchema = type({
  'banDurationSeconds?': type('string').describe(
    'The duration of the ban. This property is only present if the banType is temporary.',
  ),
  'banType?': type("'permanent' | 'temporary'").describe('The type of ban.'),
  'bannedUserDetails?': ChannelProfileDetailsSchema.describe(
    'The details of the user that was banned.',
  ),
})

export type LiveChatUserBannedMessageDetails = typeof LiveChatUserBannedMessageDetailsSchema.infer

export const LiveChatMessageSnippetSchema = type({
  'authorChannelId?': type('string').describe(
    'The ID of the user that authored this message, this field is not always filled. textMessageEvent - the user that wrote the message fanFundingEvent - the user that funded the broadcast newSponsorEvent - the user that just became a sponsor memberMilestoneChatEvent - the member that sent the message membershipGiftingEvent - the user that made the purchase giftMembershipReceivedEvent - the user that received the gift membership messageDeletedEvent - the moderator that took the action messageRetractedEvent - the author that retracted their message userBannedEvent - the moderator that took the action superChatEvent - the user that made the purchase superStickerEvent - the user that made the purchase pollEvent - the user that created the poll',
  ),
  'displayMessage?': type('string').describe(
    'Contains a string that can be displayed to the user. If this field is not present the message is silent, at the moment only messages of type TOMBSTONE and CHAT_ENDED_EVENT are silent.',
  ),
  'fanFundingEventDetails?': LiveChatFanFundingEventDetailsSchema.describe(
    "Details about the funding event, this is only set if the type is 'fanFundingEvent'.",
  ),
  'giftMembershipReceivedDetails?': LiveChatGiftMembershipReceivedDetailsSchema.describe(
    "Details about the Gift Membership Received event, this is only set if the type is 'giftMembershipReceivedEvent'.",
  ),
  'hasDisplayContent?': type('boolean').describe(
    'Whether the message has display content that should be displayed to users.',
  ),
  'liveChatId?': 'string',
  'memberMilestoneChatDetails?': LiveChatMemberMilestoneChatDetailsSchema.describe(
    "Details about the Member Milestone Chat event, this is only set if the type is 'memberMilestoneChatEvent'.",
  ),
  'membershipGiftingDetails?': LiveChatMembershipGiftingDetailsSchema.describe(
    "Details about the Membership Gifting event, this is only set if the type is 'membershipGiftingEvent'.",
  ),
  'messageDeletedDetails?': LiveChatMessageDeletedDetailsSchema,
  'messageRetractedDetails?': LiveChatMessageRetractedDetailsSchema,
  'newSponsorDetails?': LiveChatNewSponsorDetailsSchema.describe(
    'Details about the New Member Announcement event, this is only set if the type is \'newSponsorEvent\'. Please note that "member" is the new term for "sponsor".',
  ),
  'pollDetails?': LiveChatPollDetailsSchema.describe(
    "Details about the poll event, this is only set if the type is 'pollEvent'.",
  ),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the message was orignally published.'),
  'superChatDetails?': LiveChatSuperChatDetailsSchema.describe(
    "Details about the Super Chat event, this is only set if the type is 'superChatEvent'.",
  ),
  'superStickerDetails?': LiveChatSuperStickerDetailsSchema.describe(
    "Details about the Super Sticker event, this is only set if the type is 'superStickerEvent'.",
  ),
  'textMessageDetails?': LiveChatTextMessageDetailsSchema.describe(
    "Details about the text message, this is only set if the type is 'textMessageEvent'.",
  ),
  'type?': type
    .enumerated(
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
    )
    .describe(
      'The type of message, this will always be present, it determines the contents of the message as well as which fields will be present.',
    ),
  'userBannedDetails?': LiveChatUserBannedMessageDetailsSchema,
}).describe('Next ID: 34')

export type LiveChatMessageSnippet = typeof LiveChatMessageSnippetSchema.infer

export const LiveChatMessageSchema = type({
  'authorDetails?': LiveChatMessageAuthorDetailsSchema.describe(
    'The authorDetails object contains basic details about the user that posted this message.',
  ),
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube assigns to uniquely identify the message.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
  ),
  'snippet?': LiveChatMessageSnippetSchema.describe(
    'The snippet object contains basic details about the message.',
  ),
}).describe('A *liveChatMessage* resource represents a chat message in a YouTube Live Chat.')

export type LiveChatMessage = typeof LiveChatMessageSchema.infer

export const LiveChatMessageListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(LiveChatMessageSchema).array(),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessageListResponse".',
  ),
  'nextPageToken?': 'string',
  'offlineAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the underlying stream went offline.'),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'pollingIntervalMillis?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The amount of time the client should wait before polling again.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type LiveChatMessageListResponse = typeof LiveChatMessageListResponseSchema.infer

export const LiveChatModeratorSnippetSchema = type({
  'liveChatId?': type('string').describe('The ID of the live chat this moderator can act on.'),
  'moderatorDetails?': ChannelProfileDetailsSchema.describe('Details about the moderator.'),
})

export type LiveChatModeratorSnippet = typeof LiveChatModeratorSnippetSchema.infer

export const LiveChatModeratorSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube assigns to uniquely identify the moderator.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
  ),
  'snippet?': LiveChatModeratorSnippetSchema.describe(
    'The snippet object contains basic details about the moderator.',
  ),
}).describe(
  'A *liveChatModerator* resource represents a moderator for a YouTube live chat. A chat moderator has the ability to ban/unban users from a chat, remove message, etc.',
)

export type LiveChatModerator = typeof LiveChatModeratorSchema.infer

export const LiveChatModeratorListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(LiveChatModeratorSchema)
    .array()
    .describe('A list of moderators that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModeratorListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type LiveChatModeratorListResponse = typeof LiveChatModeratorListResponseSchema.infer

export const LiveStreamContentDetailsSchema = type({
  'closedCaptionsIngestionUrl?': type('string').describe(
    'The ingestion URL where the closed captions of this stream are sent.',
  ),
  'isReusable?': type('boolean').describe(
    'Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. If you set this value to false, then the stream will not be reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: - A non-reusable stream can only be bound to one broadcast. - A non-reusable stream might be deleted by an automated process after the broadcast ends. - The liveStreams.list method does not list non-reusable streams if you call the method and set the mine parameter to true. The only way to use that method to retrieve the resource for a non-reusable stream is to use the id parameter to identify the stream. ',
  ),
}).describe('Detailed settings of a stream.')

export type LiveStreamContentDetails = typeof LiveStreamContentDetailsSchema.infer

export const LiveStreamSnippetSchema = type({
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.',
  ),
  'description?': type('string').describe(
    "The stream's description. The value cannot be longer than 10000 characters.",
  ),
  'isDefaultStream?': 'boolean',
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the stream was created.'),
  'title?': type('string').describe(
    "The stream's title. The value must be between 1 and 128 characters long.",
  ),
})

export type LiveStreamSnippet = typeof LiveStreamSnippetSchema.infer

export const LiveStreamConfigurationIssueSchema = type({
  'description?': type('string').describe(
    'The long-form description of the issue and how to resolve it.',
  ),
  'reason?': type('string').describe('The short-form reason for this issue.'),
  'severity?': type("'info' | 'warning' | 'error'").describe(
    'How severe this issue is to the stream.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('The kind of error happening.'),
})

export type LiveStreamConfigurationIssue = typeof LiveStreamConfigurationIssueSchema.infer

export const LiveStreamHealthStatusSchema = type({
  'configurationIssues?': type(LiveStreamConfigurationIssueSchema)
    .array()
    .describe('The configurations issues on this stream'),
  'lastUpdateTimeSeconds?': type('string').describe(
    'The last time this status was updated (in seconds)',
  ),
  'status?': type("'good' | 'ok' | 'bad' | 'noData' | 'revoked'").describe(
    'The status code of this stream',
  ),
})

export type LiveStreamHealthStatus = typeof LiveStreamHealthStatusSchema.infer

export const LiveStreamStatusSchema = type({
  'healthStatus?': LiveStreamHealthStatusSchema.describe('The health status of the stream.'),
  'streamStatus?': "'created' | 'ready' | 'active' | 'inactive' | 'error'",
}).describe('Brief description of the live stream status.')

export type LiveStreamStatus = typeof LiveStreamStatusSchema.infer

export const LiveStreamSchema = type({
  'cdn?': CdnSettingsSchema.describe(
    "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
  ),
  'contentDetails?': LiveStreamContentDetailsSchema.describe(
    'The content_details object contains information about the stream, including the closed captions ingestion URL.',
  ),
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube assigns to uniquely identify the stream.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
  ),
  'snippet?': LiveStreamSnippetSchema.describe(
    'The snippet object contains basic details about the stream, including its channel, title, and description.',
  ),
  'status?': LiveStreamStatusSchema.describe(
    "The status object contains information about live stream's status.",
  ),
}).describe('A live stream describes a live ingestion point.')

export type LiveStream = typeof LiveStreamSchema.infer

export const LiveStreamListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(LiveStreamSchema)
    .array()
    .describe('A list of live streams that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStreamListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema,
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type LiveStreamListResponse = typeof LiveStreamListResponseSchema.infer

export const MembershipsDurationSchema = type({
  'memberSince?': type('string').describe(
    'The date and time when the user became a continuous member across all levels.',
  ),
  'memberTotalDurationMonths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The cumulative time the user has been a member across all levels in complete months (the time is rounded down to the nearest integer).',
  ),
})

export type MembershipsDuration = typeof MembershipsDurationSchema.infer

export const MembershipsDurationAtLevelSchema = type({
  'level?': type('string').describe('Pricing level ID.'),
  'memberSince?': type('string').describe(
    'The date and time when the user became a continuous member for the given level.',
  ),
  'memberTotalDurationMonths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The cumulative time the user has been a member for the given level in complete months (the time is rounded down to the nearest integer).',
  ),
})

export type MembershipsDurationAtLevel = typeof MembershipsDurationAtLevelSchema.infer

export const MembershipsDetailsSchema = type({
  'accessibleLevels?': type('string[]').describe(
    'Ids of all levels that the user has access to. This includes the currently active level and all other levels that are included because of a higher purchase.',
  ),
  'highestAccessibleLevel?': type('string').describe(
    'Id of the highest level that the user has access to at the moment.',
  ),
  'highestAccessibleLevelDisplayName?': type('string').describe(
    'Display name for the highest level that the user has access to at the moment.',
  ),
  'membershipsDuration?': MembershipsDurationSchema.describe(
    'Data about memberships duration without taking into consideration pricing levels.',
  ),
  'membershipsDurationAtLevels?': type(MembershipsDurationAtLevelSchema)
    .array()
    .describe('Data about memberships duration on particular pricing levels.'),
})

export type MembershipsDetails = typeof MembershipsDetailsSchema.infer

export const MemberSnippetSchema = type({
  'creatorChannelId?': type('string').describe(
    "The id of the channel that's offering memberships.",
  ),
  'memberDetails?': ChannelProfileDetailsSchema.describe('Details about the member.'),
  'membershipsDetails?': MembershipsDetailsSchema.describe("Details about the user's membership."),
})

export type MemberSnippet = typeof MemberSnippetSchema.infer

export const MemberSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#member".',
  ),
  'snippet?': MemberSnippetSchema.describe(
    'The snippet object contains basic details about the member.',
  ),
}).describe(
  'A *member* resource represents a member for a YouTube channel. A member provides recurring monetary support to a creator and receives special benefits.',
)

export type Member = typeof MemberSchema.infer

export const MemberListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(MemberSchema)
    .array()
    .describe('A list of members that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#memberListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema,
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type MemberListResponse = typeof MemberListResponseSchema.infer

export const MembershipsLevelSnippetSchema = type({
  'creatorChannelId?': type('string').describe(
    "The id of the channel that's offering channel memberships.",
  ),
  'levelDetails?': LevelDetailsSchema.describe('Details about the pricing level.'),
})

export type MembershipsLevelSnippet = typeof MembershipsLevelSnippetSchema.infer

export const MembershipsLevelSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe(
    'The ID that YouTube assigns to uniquely identify the memberships level.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
  ),
  'snippet?': MembershipsLevelSnippetSchema.describe(
    'The snippet object contains basic details about the level.',
  ),
}).describe(
  'A *membershipsLevel* resource represents an offer made by YouTube creators for their fans. Users can become members of the channel by joining one of the available levels. They will provide recurring monetary support and receives special benefits.',
)

export type MembershipsLevel = typeof MembershipsLevelSchema.infer

export const MembershipsLevelListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(MembershipsLevelSchema)
    .array()
    .describe('A list of pricing levels offered by a creator to the fans.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
  ),
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type MembershipsLevelListResponse = typeof MembershipsLevelListResponseSchema.infer

export const PlaylistContentDetailsSchema = type({
  'itemCount?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The number of videos in the playlist.',
  ),
})

export type PlaylistContentDetails = typeof PlaylistContentDetailsSchema.infer

export const PlaylistLocalizationSchema = type({
  'description?': type('string').describe("The localized strings for playlist's description."),
  'title?': type('string').describe("The localized strings for playlist's title."),
}).describe('Playlist localization setting')

export type PlaylistLocalization = typeof PlaylistLocalizationSchema.infer

export const PlaylistPlayerSchema = type({
  'embedHtml?': type('string').describe(
    'An <iframe> tag that embeds a player that will play the playlist.',
  ),
})

export type PlaylistPlayer = typeof PlaylistPlayerSchema.infer

export const PlaylistSnippetSchema = type({
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the channel that published the playlist.',
  ),
  'channelTitle?': type('string').describe(
    'The channel title of the channel that the video belongs to.',
  ),
  'defaultLanguage?': type('string').describe(
    "The language of the playlist's default title and description.",
  ),
  'description?': type('string').describe("The playlist's description."),
  'localized?': PlaylistLocalizationSchema.describe('Localized title and description, read-only.'),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the playlist was created.'),
  'tags?': type('string[]').describe('Keyword tags associated with the playlist.'),
  'thumbnailVideoId?': type('string').describe(
    'Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.',
  ),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the playlist. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
  ),
  'title?': type('string').describe("The playlist's title."),
}).describe('Basic details about a playlist, including title, description and thumbnails.')

export type PlaylistSnippet = typeof PlaylistSnippetSchema.infer

export const PlaylistStatusSchema = type({
  'privacyStatus?': type("'public' | 'unlisted' | 'private'").describe(
    "The playlist's privacy status.",
  ),
})

export type PlaylistStatus = typeof PlaylistStatusSchema.infer

export const PlaylistSchema = type({
  'contentDetails?': PlaylistContentDetailsSchema.describe(
    'The contentDetails object contains information like video count.',
  ),
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube uses to uniquely identify the playlist.'),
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
}).describe(
  "A *playlist* resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. A playlist can contain up to 200 videos, and YouTube does not limit the number of playlists that each user creates. By default, playlists are publicly visible to other users, but playlists can be public or private. YouTube also uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods.",
)

export type Playlist = typeof PlaylistSchema.infer

export const PlaylistImageSnippetSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The image height.',
  ),
  'playlistId?': type('string').describe(
    'The Playlist ID of the playlist this image is associated with.',
  ),
  'type?': type("'hero'").describe('The image type.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The image width.',
  ),
}).describe(
  "A *playlistImage* resource identifies another resource, such as a image, that is associated with a playlist. In addition, the playlistImage resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistImages.list method to retrieve image data for any of those playlists. You can also add or remove images from those lists by calling the playlistImages.insert and playlistImages.delete methods.",
)

export type PlaylistImageSnippet = typeof PlaylistImageSnippetSchema.infer

export const PlaylistImageSchema = type({
  'id?': type('string').describe('Identifies this resource (playlist id and image type).'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
  ),
  'snippet?': PlaylistImageSnippetSchema,
})

export type PlaylistImage = typeof PlaylistImageSchema.infer

export const PlaylistImageListResponseSchema = type({
  'items?': type(PlaylistImageSchema).array(),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImageListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
})

export type PlaylistImageListResponse = typeof PlaylistImageListResponseSchema.infer

export const PlaylistItemContentDetailsSchema = type({
  'endAt?': type('string').describe(
    'The time, measured in seconds from the start of the video, when the video should stop playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) By default, assume that the video.endTime is the end of the video.',
  ),
  'note?': type('string').describe('A user-generated note for this item.'),
  'startAt?': type('string').describe(
    'The time, measured in seconds from the start of the video, when the video should start playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) The default value is 0.',
  ),
  'videoId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify a video. To retrieve the video resource, set the id query parameter to this value in your API request.',
  ),
  'videoPublishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the video was published to YouTube.'),
})

export type PlaylistItemContentDetails = typeof PlaylistItemContentDetailsSchema.infer

export const PlaylistItemSnippetSchema = type({
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the user that added the item to the playlist.',
  ),
  'channelTitle?': type('string').describe(
    'Channel title for the channel that the playlist item belongs to.',
  ),
  'description?': type('string').describe("The item's description."),
  'playlistId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify thGe playlist that the playlist item is in.',
  ),
  'position?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The order in which the item appears in the playlist. The value uses a zero-based index, so the first item has a position of 0, the second item has a position of 1, and so forth.',
  ),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the item was added to the playlist.'),
  'resourceId?': ResourceIdSchema.describe(
    'The id object contains information that can be used to uniquely identify the resource that is included in the playlist as the playlist item.',
  ),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the playlist item. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
  ),
  'title?': type('string').describe("The item's title."),
  'videoOwnerChannelId?': type('string').describe(
    'Channel id for the channel this video belongs to.',
  ),
  'videoOwnerChannelTitle?': type('string').describe(
    'Channel title for the channel this video belongs to.',
  ),
}).describe(
  'Basic details about a playlist, including title, description and thumbnails. Basic details of a YouTube Playlist item provided by the author. Next ID: 15',
)

export type PlaylistItemSnippet = typeof PlaylistItemSnippetSchema.infer

export const PlaylistItemStatusSchema = type({
  'privacyStatus?': type("'public' | 'unlisted' | 'private'").describe(
    "This resource's privacy status.",
  ),
}).describe("Information about the playlist item's privacy status.")

export type PlaylistItemStatus = typeof PlaylistItemStatusSchema.infer

export const PlaylistItemSchema = type({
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
}).describe(
  "A *playlistItem* resource identifies another resource, such as a video, that is included in a playlist. In addition, the playlistItem resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods. For example, if a user gives a positive rating to a video, you would insert that video into the liked videos playlist for that user's channel.",
)

export type PlaylistItem = typeof PlaylistItemSchema.infer

export const PlaylistItemListResponseSchema = type({
  'etag?': 'string',
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(PlaylistItemSchema)
    .array()
    .describe('A list of playlist items that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItemListResponse". Etag of this resource.',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type PlaylistItemListResponse = typeof PlaylistItemListResponseSchema.infer

export const PlaylistListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(PlaylistSchema)
    .array()
    .describe('A list of playlists that match the request criteria'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type PlaylistListResponse = typeof PlaylistListResponseSchema.infer

export const SearchResultSnippetSchema = type({
  'channelId?': type('string').describe(
    'The value that YouTube uses to uniquely identify the channel that published the resource that the search result identifies.',
  ),
  'channelTitle?': type('string').describe(
    'The title of the channel that published the resource that the search result identifies.',
  ),
  'description?': type('string').describe('A description of the search result.'),
  'liveBroadcastContent?': type("'none' | 'upcoming' | 'live' | 'completed'").describe(
    'It indicates if the resource (video or channel) has upcoming/active live broadcast content. Or it\'s "none" if there is not any upcoming/active live broadcasts.',
  ),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date and time of the resource that the search result identifies.'),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the search result. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
  ),
  'title?': type('string').describe('The title of the search result.'),
}).describe(
  'Basic details about a search result, including title, description and thumbnails of the item referenced by the search result.',
)

export type SearchResultSnippet = typeof SearchResultSnippetSchema.infer

export const SearchResultSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': ResourceIdSchema.describe(
    'The id object contains information that can be used to uniquely identify the resource that matches the search request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#searchResult".',
  ),
  'snippet?': SearchResultSnippetSchema.describe(
    "The snippet object contains basic details about a search result, such as its title or description. For example, if the search result is a video, then the title will be the video's title and the description will be the video's description.",
  ),
}).describe(
  'A search result contains information about a YouTube video, channel, or playlist that matches the search parameters specified in an API request. While a search result points to a uniquely identifiable resource, like a video, it does not have its own persistent data.',
)

export type SearchResult = typeof SearchResultSchema.infer

export const SearchListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(SearchResultSchema)
    .array()
    .describe('Pagination information for token pagination.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#searchListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'regionCode?': 'string',
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type SearchListResponse = typeof SearchListResponseSchema.infer

export const SubscriptionContentDetailsSchema = type({
  'activityType?': type("'subscriptionActivityTypeUnspecified' | 'all' | 'uploads'").describe(
    'The type of activity this subscription is for (only uploads, everything).',
  ),
  'newItemCount?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The number of new items in the subscription since its content was last read.',
  ),
  'totalItemCount?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The approximate number of items that the subscription points to.',
  ),
}).describe('Details about the content to witch a subscription refers.')

export type SubscriptionContentDetails = typeof SubscriptionContentDetailsSchema.infer

export const SubscriptionSnippetSchema = type({
  'channelId?': type('string').describe(
    "The ID that YouTube uses to uniquely identify the subscriber's channel.",
  ),
  'channelTitle?': type('string').describe(
    'Channel title for the channel that the subscription belongs to.',
  ),
  'description?': type('string').describe("The subscription's details."),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the subscription was created.'),
  'resourceId?': ResourceIdSchema.describe(
    'The id object contains information about the channel that the user subscribed to.',
  ),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
  ),
  'title?': type('string').describe("The subscription's title."),
}).describe(
  'Basic details about a subscription, including title, description and thumbnails of the subscribed item.',
)

export type SubscriptionSnippet = typeof SubscriptionSnippetSchema.infer

export const SubscriptionSubscriberSnippetSchema = type({
  'channelId?': type('string').describe('The channel ID of the subscriber.'),
  'description?': type('string').describe('The description of the subscriber.'),
  'thumbnails?': ThumbnailDetailsSchema.describe('Thumbnails for this subscriber.'),
  'title?': type('string').describe('The title of the subscriber.'),
}).describe(
  "Basic details about a subscription's subscriber including title, description, channel ID and thumbnails.",
)

export type SubscriptionSubscriberSnippet = typeof SubscriptionSubscriberSnippetSchema.infer

export const SubscriptionSchema = type({
  'contentDetails?': SubscriptionContentDetailsSchema.describe(
    'The contentDetails object contains basic statistics about the subscription.',
  ),
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID that YouTube uses to uniquely identify the subscription.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
  ),
  'snippet?': SubscriptionSnippetSchema.describe(
    'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
  ),
  'subscriberSnippet?': SubscriptionSubscriberSnippetSchema.describe(
    'The subscriberSnippet object contains basic details about the subscriber.',
  ),
}).describe(
  'A *subscription* resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.',
)

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(SubscriptionSchema)
    .array()
    .describe('A list of subscriptions that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#subscriptionListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema,
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type SubscriptionListResponse = typeof SubscriptionListResponseSchema.infer

export const SuperChatEventSnippetSchema = type({
  'amountMicros?': type('string').describe(
    'The purchase amount, in micros of the purchase currency. e.g., 1 is represented as 1000000.',
  ),
  'channelId?': type('string').describe('Channel id where the event occurred.'),
  'commentText?': type('string').describe('The text contents of the comment left by the user.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the event occurred.'),
  'currency?': type('string').describe('The currency in which the purchase was made. ISO 4217.'),
  'displayString?': type('string').describe(
    'A rendered string that displays the purchase amount and currency (e.g., "$1.00"). The string is rendered for the given language.',
  ),
  'isSuperStickerEvent?': type('boolean').describe('True if this event is a Super Sticker event.'),
  'messageType?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The tier for the paid message, which is based on the amount of money spent to purchase the message.',
  ),
  'superStickerMetadata?': SuperStickerMetadataSchema.describe(
    'If this event is a Super Sticker event, this field will contain metadata about the Super Sticker.',
  ),
  'supporterDetails?': ChannelProfileDetailsSchema.describe('Details about the supporter.'),
})

export type SuperChatEventSnippet = typeof SuperChatEventSnippetSchema.infer

export const SuperChatEventSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe(
    'The ID that YouTube assigns to uniquely identify the Super Chat event.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEvent"`.',
  ),
  'snippet?': SuperChatEventSnippetSchema.describe(
    'The `snippet` object contains basic details about the Super Chat event.',
  ),
}).describe(
  'A `__superChatEvent__` resource represents a Super Chat purchase on a YouTube channel.',
)

export type SuperChatEvent = typeof SuperChatEventSchema.infer

export const SuperChatEventListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(SuperChatEventSchema)
    .array()
    .describe('A list of Super Chat purchases that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#superChatEventListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema,
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type SuperChatEventListResponse = typeof SuperChatEventListResponseSchema.infer

export const TestItemTestItemSnippetSchema = type({})

export type TestItemTestItemSnippet = typeof TestItemTestItemSnippetSchema.infer

export const TestItemSchema = type({
  'featuredPart?': 'boolean',
  'gaia?': 'string',
  'id?': 'string',
  'snippet?': TestItemTestItemSnippetSchema,
})

export type TestItem = typeof TestItemSchema.infer

export const ThirdPartyLinkSnippetSchema = type({
  'channelToStoreLink?': ChannelToStoreLinkDetailsSchema.describe(
    'Information specific to a link between a channel and a store on a merchandising platform.',
  ),
  'type?': type("'linkUnspecified' | 'channelToStoreLink'").describe(
    'Type of the link named after the entities that are being linked.',
  ),
}).describe(
  'Basic information about a third party account link, including its type and type-specific information.',
)

export type ThirdPartyLinkSnippet = typeof ThirdPartyLinkSnippetSchema.infer

export const ThirdPartyLinkStatusSchema = type({
  'linkStatus?': "'unknown' | 'failed' | 'pending' | 'linked'",
}).describe('The third-party link status object contains information about the status of the link.')

export type ThirdPartyLinkStatus = typeof ThirdPartyLinkStatusSchema.infer

export const ThirdPartyLinkSchema = type({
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
}).describe(
  'A *third party account link* resource represents a link between a YouTube account or a channel and an account on a third-party service.',
)

export type ThirdPartyLink = typeof ThirdPartyLinkSchema.infer

export const ThirdPartyLinkListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'items?': type(ThirdPartyLinkSchema).array(),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLinkListResponse".',
  ),
})

export type ThirdPartyLinkListResponse = typeof ThirdPartyLinkListResponseSchema.infer

export const ThumbnailSetResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(ThumbnailDetailsSchema).array().describe('A list of thumbnails.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#thumbnailSetResponse".',
  ),
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type ThumbnailSetResponse = typeof ThumbnailSetResponseSchema.infer

export const VideoAgeGatingSchema = type({
  'alcoholContent?': type('boolean').describe(
    'Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.',
  ),
  'restricted?': type('boolean').describe(
    "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
  ),
  'videoGameRating?': type("'anyone' | 'm15Plus' | 'm16Plus' | 'm17Plus'").describe(
    'Video game rating, if any.',
  ),
})

export type VideoAgeGating = typeof VideoAgeGatingSchema.infer

export const VideoContentDetailsRegionRestrictionSchema = type({
  'allowed?': type('string[]').describe(
    'A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.',
  ),
  'blocked?': type('string[]').describe(
    'A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.',
  ),
}).describe('DEPRECATED Region restriction of the video.')

export type VideoContentDetailsRegionRestriction =
  typeof VideoContentDetailsRegionRestrictionSchema.infer

export const VideoContentDetailsSchema = type({
  'caption?': type("'true' | 'false'").describe(
    'The value of captions indicates whether the video has captions or not.',
  ),
  'contentRating?': ContentRatingSchema.describe(
    'Specifies the ratings that the video received under various rating schemes.',
  ),
  'countryRestriction?': AccessPolicySchema.describe(
    'The countryRestriction object contains information about the countries where a video is (or is not) viewable.',
  ),
  'definition?': type("'sd' | 'hd'").describe(
    'The value of definition indicates whether the video is available in high definition or only in standard definition.',
  ),
  'dimension?': type('string').describe(
    'The value of dimension indicates whether the video is available in 3D or in 2D.',
  ),
  'duration?': type('string').describe(
    'The length of the video. The tag value is an ISO 8601 duration in the format PT#M#S, in which the letters PT indicate that the value specifies a period of time, and the letters M and S refer to length in minutes and seconds, respectively. The # characters preceding the M and S letters are both integers that specify the number of minutes (or seconds) of the video. For example, a value of PT15M51S indicates that the video is 15 minutes and 51 seconds long.',
  ),
  'hasCustomThumbnail?': type('boolean').describe(
    'Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.',
  ),
  'licensedContent?': type('boolean').describe(
    'The value of is_license_content indicates whether the video is licensed content.',
  ),
  'projection?': type("'rectangular' | '360'").describe(
    'Specifies the projection format of the video.',
  ),
  'regionRestriction?': VideoContentDetailsRegionRestrictionSchema.describe(
    'The regionRestriction object contains information about the countries where a video is (or is not) viewable. The object will contain either the contentDetails.regionRestriction.allowed property or the contentDetails.regionRestriction.blocked property.',
  ),
}).describe('Details about the content of a YouTube Video.')

export type VideoContentDetails = typeof VideoContentDetailsSchema.infer

export const VideoFileDetailsAudioStreamSchema = type({
  'bitrateBps?': type('string').describe("The audio stream's bitrate, in bits per second."),
  'channelCount?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The number of audio channels that the stream contains.',
  ),
  'codec?': type('string').describe('The audio codec that the stream uses.'),
  'vendor?': type('string').describe(
    'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
  ),
}).describe('Information about an audio stream.')

export type VideoFileDetailsAudioStream = typeof VideoFileDetailsAudioStreamSchema.infer

export const VideoFileDetailsVideoStreamSchema = type({
  'aspectRatio?': type('number').describe(
    "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
  ),
  'bitrateBps?': type('string').describe("The video stream's bitrate, in bits per second."),
  'codec?': type('string').describe('The video codec that the stream uses.'),
  'frameRateFps?': type('number').describe("The video stream's frame rate, in frames per second."),
  'heightPixels?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    "The encoded video content's height in pixels.",
  ),
  'rotation?': type("'none' | 'clockwise' | 'upsideDown' | 'counterClockwise' | 'other'").describe(
    'The amount that YouTube needs to rotate the original source content to properly display the video.',
  ),
  'vendor?': type('string').describe(
    'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
  ),
  'widthPixels?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as width_pixels / height_pixels.",
  ),
}).describe('Information about a video stream.')

export type VideoFileDetailsVideoStream = typeof VideoFileDetailsVideoStreamSchema.infer

export const VideoFileDetailsSchema = type({
  'audioStreams?': type(VideoFileDetailsAudioStreamSchema)
    .array()
    .describe(
      'A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.',
    ),
  'bitrateBps?': type('string').describe(
    "The uploaded video file's combined (video and audio) bitrate in bits per second.",
  ),
  'container?': type('string').describe("The uploaded video file's container format."),
  'creationTime?': type('string').describe(
    'The date and time when the uploaded video file was created. The value is specified in ISO 8601 format. Currently, the following ISO 8601 formats are supported: - Date only: YYYY-MM-DD - Naive time: YYYY-MM-DDTHH:MM:SS - Time with timezone: YYYY-MM-DDTHH:MM:SS+HH:MM ',
  ),
  'durationMs?': type('string').describe('The length of the uploaded video in milliseconds.'),
  'fileName?': type('string').describe(
    "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
  ),
  'fileSize?': type('string').describe(
    "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
  ),
  'fileType?': type(
    "'video' | 'audio' | 'image' | 'archive' | 'document' | 'project' | 'other'",
  ).describe(
    "The uploaded file's type as detected by YouTube's video processing engine. Currently, YouTube only processes video files, but this field is present whether a video file or another type of file was uploaded.",
  ),
  'videoStreams?': type(VideoFileDetailsVideoStreamSchema)
    .array()
    .describe(
      'A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.',
    ),
}).describe(
  'Describes original video file properties, including technical details about audio and video streams, but also metadata information like content length, digitization time, or geotagging information.',
)

export type VideoFileDetails = typeof VideoFileDetailsSchema.infer

export const VideoLiveStreamingDetailsSchema = type({
  'activeLiveChatId?': type('string').describe(
    'The ID of the currently active live chat attached to this video. This field is filled only if the video is a currently live broadcast that has live chat. Once the broadcast transitions to complete this field will be removed and the live chat closed down. For persistent broadcasts that live chat id will no longer be tied to this video but rather to the new video being displayed at the persistent page.',
  ),
  'actualEndTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time that the broadcast actually ended. This value will not be available until the broadcast is over.',
  ),
  'actualStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time that the broadcast actually started. This value will not be available until the broadcast begins.',
  ),
  'concurrentViewers?': type('string').describe(
    'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
  ),
  'scheduledEndTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to contiue indefinitely.',
  ),
  'scheduledStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time that the broadcast is scheduled to begin.'),
}).describe('Details about the live streaming metadata.')

export type VideoLiveStreamingDetails = typeof VideoLiveStreamingDetailsSchema.infer

export const VideoLocalizationSchema = type({
  'description?': type('string').describe("Localized version of the video's description."),
  'title?': type('string').describe("Localized version of the video's title."),
}).describe('Localized versions of certain video properties (e.g. title).')

export type VideoLocalization = typeof VideoLocalizationSchema.infer

export const VideoMonetizationDetailsSchema = type({
  'access?': AccessPolicySchema.describe(
    'The value of access indicates whether the video can be monetized or not.',
  ),
}).describe('Details about monetization of a YouTube Video.')

export type VideoMonetizationDetails = typeof VideoMonetizationDetailsSchema.infer

export const VideoPlayerSchema = type({
  'embedHeight?': 'string',
  'embedHtml?': type('string').describe(
    'An <iframe> tag that embeds a player that will play the video.',
  ),
  'embedWidth?': type('string').describe('The embed width'),
}).describe('Player to be used for a video playback.')

export type VideoPlayer = typeof VideoPlayerSchema.infer

export const VideoProcessingDetailsProcessingProgressSchema = type({
  'partsProcessed?': type('string').describe(
    'The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating: 100 * parts_processed / parts_total Note that since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, it is possible that the calculated progress could periodically decrease while YouTube processes a video.',
  ),
  'partsTotal?': type('string').describe(
    'An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.',
  ),
  'timeLeftMs?': type('string').describe(
    'An estimate of the amount of time, in millseconds, that YouTube needs to finish processing the video.',
  ),
}).describe('Video processing progress and completion time estimate.')

export type VideoProcessingDetailsProcessingProgress =
  typeof VideoProcessingDetailsProcessingProgressSchema.infer

export const VideoProcessingDetailsSchema = type({
  'editorSuggestionsAvailability?': type('string').describe(
    'This value indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.',
  ),
  'fileDetailsAvailability?': type('string').describe(
    "This value indicates whether file details are available for the uploaded video. You can retrieve a video's file details by requesting the fileDetails part in your videos.list() request.",
  ),
  'processingFailureReason?': type(
    "'uploadFailed' | 'transcodeFailed' | 'streamingFailed' | 'other'",
  ).describe(
    "The reason that YouTube failed to process the video. This property will only have a value if the processingStatus property's value is failed.",
  ),
  'processingIssuesAvailability?': type('string').describe(
    "This value indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the the video, warnings that explain video processing problems, or errors that cause video processing problems. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
  ),
  'processingProgress?': VideoProcessingDetailsProcessingProgressSchema.describe(
    "The processingProgress object contains information about the progress YouTube has made in processing the video. The values are really only relevant if the video's processing status is processing.",
  ),
  'processingStatus?': type("'processing' | 'succeeded' | 'failed' | 'terminated'").describe(
    "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
  ),
  'tagSuggestionsAvailability?': type('string').describe(
    "This value indicates whether keyword (tag) suggestions are available for the video. Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
  ),
  'thumbnailsAvailability?': type('string').describe(
    'This value indicates whether thumbnail images have been generated for the video.',
  ),
}).describe(
  'Describes processing status and progress and availability of some other Video resource parts.',
)

export type VideoProcessingDetails = typeof VideoProcessingDetailsSchema.infer

export const VideoProjectDetailsSchema = type({}).describe(
  'DEPRECATED. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
)

export type VideoProjectDetails = typeof VideoProjectDetailsSchema.infer

export const VideoRecordingDetailsSchema = type({
  'location?': GeoPointSchema.describe('The geolocation information associated with the video.'),
  'locationDescription?': type('string').describe(
    'The text description of the location where the video was recorded.',
  ),
  'recordingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the video was recorded.'),
}).describe('Recording information associated with the video.')

export type VideoRecordingDetails = typeof VideoRecordingDetailsSchema.infer

export const VideoSnippetSchema = type({
  'categoryId?': type('string').describe('The YouTube video category associated with the video.'),
  'channelId?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the channel that the video was uploaded to.',
  ),
  'channelTitle?': type('string').describe(
    'Channel title for the channel that the video belongs to.',
  ),
  'defaultAudioLanguage?': type('string').describe(
    "The default_audio_language property specifies the language spoken in the video's default audio track.",
  ),
  'defaultLanguage?': type('string').describe("The language of the videos's default snippet."),
  'description?': type('string').describe(
    "The video's description. @mutable youtube.videos.insert youtube.videos.update",
  ),
  'liveBroadcastContent?': type("'none' | 'upcoming' | 'live' | 'completed'").describe(
    'Indicates if the video is an upcoming/active live broadcast. Or it\'s "none" if the video is not an upcoming/active live broadcast.',
  ),
  'localized?': VideoLocalizationSchema.describe(
    'Localized snippet selected with the hl parameter. If no such localization exists, this field is populated with the default snippet. (Read-only)',
  ),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the video was uploaded.'),
  'tags?': type('string[]').describe(
    'A list of keyword tags associated with the video. Tags may contain spaces.',
  ),
  'thumbnails?': ThumbnailDetailsSchema.describe(
    'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
  ),
  'title?': type('string').describe(
    "The video's title. @mutable youtube.videos.insert youtube.videos.update",
  ),
}).describe(
  'Basic details about a video, including title, description, uploader, thumbnails and category.',
)

export type VideoSnippet = typeof VideoSnippetSchema.infer

export const VideoStatisticsSchema = type({
  'commentCount?': type('string').describe('The number of comments for the video.'),
  'dislikeCount?': type('string').describe(
    'The number of users who have indicated that they disliked the video by giving it a negative rating.',
  ),
  'favoriteCount?': type('string').describe(
    'The number of users who currently have the video marked as a favorite video.',
  ),
  'likeCount?': type('string').describe(
    'The number of users who have indicated that they liked the video by giving it a positive rating.',
  ),
  'viewCount?': type('string').describe('The number of times the video has been viewed.'),
}).describe(
  'Statistics about the video, such as the number of times the video was viewed or liked.',
)

export type VideoStatistics = typeof VideoStatisticsSchema.infer

export const VideoStatusSchema = type({
  'embeddable?': type('boolean').describe(
    'This value indicates if the video can be embedded on another website. @mutable youtube.videos.insert youtube.videos.update',
  ),
  'failureReason?': type(
    "'conversion' | 'invalidFile' | 'emptyFile' | 'tooSmall' | 'codec' | 'uploadAborted'",
  ).describe(
    'This value explains why a video failed to upload. This property is only present if the uploadStatus property indicates that the upload failed.',
  ),
  'license?': type("'youtube' | 'creativeCommon'").describe(
    "The video's license. @mutable youtube.videos.insert youtube.videos.update",
  ),
  'madeForKids?': 'boolean',
  'privacyStatus?': type("'public' | 'unlisted' | 'private'").describe(
    "The video's privacy status.",
  ),
  'publicStatsViewable?': type('boolean').describe(
    'This value indicates if the extended video statistics on the watch page can be viewed by everyone. Note that the view count, likes, etc will still be visible if this is disabled. @mutable youtube.videos.insert youtube.videos.update',
  ),
  'publishAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..',
  ),
  'rejectionReason?': type(
    "'copyright' | 'inappropriate' | 'duplicate' | 'termsOfUse' | 'uploaderAccountSuspended' | 'length' | 'claim' | 'uploaderAccountClosed' | 'trademark' | 'legal'",
  ).describe(
    'This value explains why YouTube rejected an uploaded video. This property is only present if the uploadStatus property indicates that the upload was rejected.',
  ),
  'selfDeclaredMadeForKids?': 'boolean',
  'uploadStatus?': type("'uploaded' | 'processed' | 'failed' | 'rejected' | 'deleted'").describe(
    'The status of the uploaded video.',
  ),
}).describe('Basic details about a video category, such as its localized title. Next Id: 18')

export type VideoStatus = typeof VideoStatusSchema.infer

export const VideoSuggestionsTagSuggestionSchema = type({
  'categoryRestricts?': type('string[]').describe(
    'A set of video categories for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.',
  ),
  'tag?': type('string').describe('The keyword tag suggested for the video.'),
}).describe("A single tag suggestion with it's relevance information.")

export type VideoSuggestionsTagSuggestion = typeof VideoSuggestionsTagSuggestionSchema.infer

export const VideoSuggestionsSchema = type({
  'editorSuggestions?': type(
    "'videoAutoLevels' | 'videoStabilize' | 'videoCrop' | 'audioQuietAudioSwap'",
  )
    .array()
    .describe(
      'A list of video editing operations that might improve the video quality or playback experience of the uploaded video.',
    ),
  'processingErrors?': type(
    "'audioFile' | 'imageFile' | 'projectFile' | 'notAVideoFile' | 'docFile' | 'archiveFile' | 'unsupportedSpatialAudioLayout'",
  )
    .array()
    .describe(
      "A list of errors that will prevent YouTube from successfully processing the uploaded video video. These errors indicate that, regardless of the video's current processing status, eventually, that status will almost certainly be failed.",
    ),
  'processingHints?': type(
    "'nonStreamableMov' | 'sendBestQualityVideo' | 'sphericalVideo' | 'spatialAudio' | 'vrVideo' | 'hdrVideo'",
  )
    .array()
    .describe("A list of suggestions that may improve YouTube's ability to process the video."),
  'processingWarnings?': type(
    "'unknownContainer' | 'unknownVideoCodec' | 'unknownAudioCodec' | 'inconsistentResolution' | 'hasEditlist' | 'problematicVideoCodec' | 'problematicAudioCodec' | 'unsupportedVrStereoMode' | 'unsupportedSphericalProjectionType' | 'unsupportedHdrPixelFormat' | 'unsupportedHdrColorMetadata' | 'problematicHdrLookupTable'",
  )
    .array()
    .describe(
      'A list of reasons why YouTube may have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube actually processes the uploaded video file. In addition, they identify issues that are unlikely to cause the video processing to fail but that might cause problems such as sync issues, video artifacts, or a missing audio track.',
    ),
  'tagSuggestions?': type(VideoSuggestionsTagSuggestionSchema)
    .array()
    .describe(
      "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
    ),
}).describe(
  'Specifies suggestions on how to improve video content, including encoding hints, tag suggestions, and editor suggestions.',
)

export type VideoSuggestions = typeof VideoSuggestionsSchema.infer

export const VideoTopicDetailsSchema = type({
  'relevantTopicIds?': type('string[]').describe(
    'Similar to topic_id, except that these topics are merely relevant to the video. These are topics that may be mentioned in, or appear in the video. You can retrieve information about each topic using Freebase Topic API.',
  ),
  'topicCategories?': type('string[]').describe(
    "A list of Wikipedia URLs that provide a high-level description of the video's content.",
  ),
  'topicIds?': type('string[]').describe(
    'A list of Freebase topic IDs that are centrally associated with the video. These are topics that are centrally featured in the video, and it can be said that the video is mainly about each of these. You can retrieve information about each topic using the < a href="http://wiki.freebase.com/wiki/Topic_API">Freebase Topic API.',
  ),
}).describe('Freebase topic information related to the video.')

export type VideoTopicDetails = typeof VideoTopicDetailsSchema.infer

export const VideoSchema = type({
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
}).describe('A *video* resource represents a YouTube video.')

export type Video = typeof VideoSchema.infer

export const VideoAbuseReportSchema = type({
  'comments?': type('string').describe('Additional comments regarding the abuse report.'),
  'language?': type('string').describe('The language that the content was viewed in.'),
  'reasonId?': type('string').describe(
    'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
  ),
  'secondaryReasonId?': type('string').describe(
    'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
  ),
  'videoId?': type('string').describe('The ID that YouTube uses to uniquely identify the video.'),
})

export type VideoAbuseReport = typeof VideoAbuseReportSchema.infer

export const VideoAbuseReportSecondaryReasonSchema = type({
  'id?': type('string').describe('The ID of this abuse report secondary reason.'),
  'label?': type('string').describe('The localized label for this abuse report secondary reason.'),
})

export type VideoAbuseReportSecondaryReason = typeof VideoAbuseReportSecondaryReasonSchema.infer

export const VideoAbuseReportReasonSnippetSchema = type({
  'label?': type('string').describe('The localized label belonging to this abuse report reason.'),
  'secondaryReasons?': type(VideoAbuseReportSecondaryReasonSchema)
    .array()
    .describe(
      'The secondary reasons associated with this reason, if any are available. (There might be 0 or more.)',
    ),
}).describe('Basic details about a video category, such as its localized title.')

export type VideoAbuseReportReasonSnippet = typeof VideoAbuseReportReasonSnippetSchema.infer

export const VideoAbuseReportReasonSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe('The ID of this abuse report reason.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReason"`.',
  ),
  'snippet?': VideoAbuseReportReasonSnippetSchema.describe(
    'The `snippet` object contains basic details about the abuse report reason.',
  ),
}).describe(
  'A `__videoAbuseReportReason__` resource identifies a reason that a video could be reported as abusive. Video abuse report reasons are used with `video.ReportAbuse`.',
)

export type VideoAbuseReportReason = typeof VideoAbuseReportReasonSchema.infer

export const VideoAbuseReportReasonListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(VideoAbuseReportReasonSchema)
    .array()
    .describe('A list of valid abuse reasons that are used with `video.ReportAbuse`.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReasonListResponse"`.',
  ),
  'visitorId?': type('string').describe('The `visitorId` identifies the visitor.'),
})

export type VideoAbuseReportReasonListResponse =
  typeof VideoAbuseReportReasonListResponseSchema.infer

export const VideoCategorySnippetSchema = type({
  'assignable?': 'boolean',
  'channelId?': type('string').describe('The YouTube channel that created the video category.'),
  'title?': type('string').describe("The video category's title."),
}).describe('Basic details about a video category, such as its localized title.')

export type VideoCategorySnippet = typeof VideoCategorySnippetSchema.infer

export const VideoCategorySchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'id?': type('string').describe(
    'The ID that YouTube uses to uniquely identify the video category.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategory".',
  ),
  'snippet?': VideoCategorySnippetSchema.describe(
    'The snippet object contains basic details about the video category, including its title.',
  ),
}).describe(
  'A *videoCategory* resource identifies a category that has been or could be associated with uploaded videos.',
)

export type VideoCategory = typeof VideoCategorySchema.infer

export const VideoCategoryListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(VideoCategorySchema)
    .array()
    .describe(
      'A list of video categories that can be associated with YouTube videos. In this map, the video category ID is the map key, and its value is the corresponding videoCategory resource.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategoryListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type VideoCategoryListResponse = typeof VideoCategoryListResponseSchema.infer

export const VideoRatingSchema = type({
  'rating?': type("'none' | 'like' | 'dislike'").describe('Rating of a video.'),
  'videoId?': type('string').describe('The ID that YouTube uses to uniquely identify the video.'),
}).describe('Basic details about rating of a video.')

export type VideoRating = typeof VideoRatingSchema.infer

export const VideoGetRatingResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(VideoRatingSchema)
    .array()
    .describe('A list of ratings that match the request criteria.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#videoGetRatingResponse".',
  ),
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type VideoGetRatingResponse = typeof VideoGetRatingResponseSchema.infer

export const VideoListResponseSchema = type({
  'etag?': type('string').describe('Etag of this resource.'),
  'eventId?': type('string').describe(
    'Serialized EventId of the request which produced this response.',
  ),
  'items?': type(VideoSchema).array(),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#videoListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
  ),
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'prevPageToken?': type('string').describe(
    'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
  ),
  'tokenPagination?': TokenPaginationSchema,
  'visitorId?': type('string').describe('The visitorId identifies the visitor.'),
})

export type VideoListResponse = typeof VideoListResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const postYoutubeV3AbuseReportsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': AbuseReportSchema['~standard'] },
  response: { '~standard': AbuseReportSchema['~standard'] },
})

export const getYoutubeV3ActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'channelId?': 'string',
      'home?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageToken?': 'string',
      'publishedAfter?': 'string',
      'publishedBefore?': 'string',
      'regionCode?': 'string',
    })['~standard'],
  },
  response: { '~standard': ActivityListResponseSchema['~standard'] },
})

export const getYoutubeV3CaptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      videoId: 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOf?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  response: { '~standard': CaptionListResponseSchema['~standard'] },
})

export const putYoutubeV3CaptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOf?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CaptionSchema['~standard'] },
})

export const postYoutubeV3CaptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOf?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CaptionSchema['~standard'] },
})

export const deleteYoutubeV3CaptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      'onBehalfOf?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})

export const getYoutubeV3CaptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOf?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'tfmt?': 'string',
      'tlang?': 'string',
    })['~standard'],
  },
})

export const postYoutubeV3ChannelBannersInsertHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'channelId?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChannelBannerResourceSchema['~standard'] },
})

export const getYoutubeV3ChannelSectionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'channelId?': 'string',
      'hl?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChannelSectionListResponseSchema['~standard'] },
})

export const putYoutubeV3ChannelSectionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSectionSchema['~standard'] },
  response: { '~standard': ChannelSectionSchema['~standard'] },
})

export const postYoutubeV3ChannelSectionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSectionSchema['~standard'] },
  response: { '~standard': ChannelSectionSchema['~standard'] },
})

export const deleteYoutubeV3ChannelSectionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})

export const getYoutubeV3ChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'categoryId?': 'string',
      'forHandle?': 'string',
      'forUsername?': 'string',
      'hl?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managedByMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onBehalfOfContentOwner?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChannelListResponseSchema['~standard'] },
})

export const putYoutubeV3ChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getYoutubeV3CommentThreadsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'allThreadsRelatedToChannelId?': 'string',
      'channelId?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'moderationStatus?': "'published' | 'heldForReview' | 'likelySpam' | 'rejected'",
      'order?': "'orderUnspecified' | 'time' | 'relevance'",
      'pageToken?': 'string',
      'searchTerms?': 'string',
      'textFormat?': "'textFormatUnspecified' | 'html' | 'plainText'",
      'videoId?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommentThreadListResponseSchema['~standard'] },
})

export const putYoutubeV3CommentThreadsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'part?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CommentThreadSchema['~standard'] },
  response: { '~standard': CommentThreadSchema['~standard'] },
})

export const postYoutubeV3CommentThreadsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CommentThreadSchema['~standard'] },
  response: { '~standard': CommentThreadSchema['~standard'] },
})

export const getYoutubeV3CommentsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
      'parentId?': 'string',
      'textFormat?': "'textFormatUnspecified' | 'html' | 'plainText'",
    })['~standard'],
  },
  response: { '~standard': CommentListResponseSchema['~standard'] },
})

export const putYoutubeV3CommentsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const postYoutubeV3CommentsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const deleteYoutubeV3CommentsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
})

export const postYoutubeV3CommentsMarkAsSpamHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postYoutubeV3CommentsSetModerationStatusHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      moderationStatus: "'published' | 'heldForReview' | 'likelySpam' | 'rejected'",
      'banAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getYoutubeV3I18nLanguagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hl?': 'string',
    })['~standard'],
  },
  response: { '~standard': I18nLanguageListResponseSchema['~standard'] },
})

export const getYoutubeV3I18nRegionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hl?': 'string',
    })['~standard'],
  },
  response: { '~standard': I18nRegionListResponseSchema['~standard'] },
})

export const getYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'broadcastStatus?':
        "'broadcastStatusFilterUnspecified' | 'all' | 'active' | 'upcoming' | 'completed'",
      'broadcastType?': "'broadcastTypeFilterUnspecified' | 'all' | 'event' | 'persistent'",
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiveBroadcastListResponseSchema['~standard'] },
})

export const putYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  json: { '~standard': LiveBroadcastSchema['~standard'] },
  response: { '~standard': LiveBroadcastSchema['~standard'] },
})

export const postYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  json: { '~standard': LiveBroadcastSchema['~standard'] },
  response: { '~standard': LiveBroadcastSchema['~standard'] },
})

export const deleteYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
})

export const postYoutubeV3LiveBroadcastsBindHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'streamId?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiveBroadcastSchema['~standard'] },
})

export const postYoutubeV3LiveBroadcastsCuepointHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'id?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'part?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CuepointSchema['~standard'] },
  response: { '~standard': CuepointSchema['~standard'] },
})

export const postYoutubeV3LiveBroadcastsTransitionHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      broadcastStatus: "'statusUnspecified' | 'testing' | 'live' | 'complete'",
      id: 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiveBroadcastSchema['~standard'] },
})

export const postYoutubeV3LiveChatBansHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': LiveChatBanSchema['~standard'] },
  response: { '~standard': LiveChatBanSchema['~standard'] },
})

export const deleteYoutubeV3LiveChatBansHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
})

export const getYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      liveChatId: 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hl?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 200 & number.integer <= 2000'),
      'pageToken?': 'string',
      'profileImageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 16 & number.integer <= 720'),
    })['~standard'],
  },
  response: { '~standard': LiveChatMessageListResponseSchema['~standard'] },
})

export const postYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': LiveChatMessageSchema['~standard'] },
  response: { '~standard': LiveChatMessageSchema['~standard'] },
})

export const deleteYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
})

export const getYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      liveChatId: 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiveChatModeratorListResponseSchema['~standard'] },
})

export const postYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': LiveChatModeratorSchema['~standard'] },
  response: { '~standard': LiveChatModeratorSchema['~standard'] },
})

export const deleteYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
})

export const getYoutubeV3LiveStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiveStreamListResponseSchema['~standard'] },
})

export const putYoutubeV3LiveStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  json: { '~standard': LiveStreamSchema['~standard'] },
  response: { '~standard': LiveStreamSchema['~standard'] },
})

export const postYoutubeV3LiveStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  json: { '~standard': LiveStreamSchema['~standard'] },
  response: { '~standard': LiveStreamSchema['~standard'] },
})

export const deleteYoutubeV3LiveStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
})

export const getYoutubeV3MembersHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filterByMemberChannelId?': 'string',
      'hasAccessToLevel?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'mode?': "'listMembersModeUnknown' | 'updates' | 'all_current'",
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': MemberListResponseSchema['~standard'] },
})

export const getYoutubeV3MembershipsLevelsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': MembershipsLevelListResponseSchema['~standard'] },
})

export const getYoutubeV3PlaylistImagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'pageToken?': 'string',
      'parent?': 'string',
      'part?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PlaylistImageListResponseSchema['~standard'] },
})

export const putYoutubeV3PlaylistImagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'part?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PlaylistImageSchema['~standard'] },
  response: { '~standard': PlaylistImageSchema['~standard'] },
})

export const postYoutubeV3PlaylistImagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'part?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PlaylistImageSchema['~standard'] },
})

export const deleteYoutubeV3PlaylistImagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'id?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})

export const getYoutubeV3PlaylistItemsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'onBehalfOfContentOwner?': 'string',
      'pageToken?': 'string',
      'playlistId?': 'string',
      'videoId?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlaylistItemListResponseSchema['~standard'] },
})

export const putYoutubeV3PlaylistItemsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlaylistItemSchema['~standard'] },
  response: { '~standard': PlaylistItemSchema['~standard'] },
})

export const postYoutubeV3PlaylistItemsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlaylistItemSchema['~standard'] },
  response: { '~standard': PlaylistItemSchema['~standard'] },
})

export const deleteYoutubeV3PlaylistItemsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})

export const getYoutubeV3PlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'channelId?': 'string',
      'hl?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlaylistListResponseSchema['~standard'] },
})

export const putYoutubeV3PlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlaylistSchema['~standard'] },
  response: { '~standard': PlaylistSchema['~standard'] },
})

export const postYoutubeV3PlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlaylistSchema['~standard'] },
  response: { '~standard': PlaylistSchema['~standard'] },
})

export const deleteYoutubeV3PlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})

export const getYoutubeV3SearchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'channelId?': 'string',
      'channelType?': "'channelTypeUnspecified' | 'any' | 'show'",
      'eventType?': "'none' | 'upcoming' | 'live' | 'completed'",
      'forContentOwner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forDeveloper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forMine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'location?': 'string',
      'locationRadius?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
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
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    })['~standard'],
  },
  response: { '~standard': SearchListResponseSchema['~standard'] },
})

export const getYoutubeV3SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'channelId?': 'string',
      'forChannelId?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50'),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'myRecentSubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'order?': "'subscriptionOrderUnspecified' | 'relevance' | 'unread' | 'alphabetical'",
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SubscriptionListResponseSchema['~standard'] },
})

export const postYoutubeV3SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const deleteYoutubeV3SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
    })['~standard'],
  },
})

export const getYoutubeV3SuperChatEventsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hl?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SuperChatEventListResponseSchema['~standard'] },
})

export const postYoutubeV3TestsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'externalChannelId?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestItemSchema['~standard'] },
  response: { '~standard': TestItemSchema['~standard'] },
})

export const getYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'externalChannelId?': 'string',
      'linkingToken?': 'string',
      'type?': "'linkUnspecified' | 'channelToStoreLink'",
    })['~standard'],
  },
  response: { '~standard': ThirdPartyLinkListResponseSchema['~standard'] },
})

export const putYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'externalChannelId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ThirdPartyLinkSchema['~standard'] },
  response: { '~standard': ThirdPartyLinkSchema['~standard'] },
})

export const postYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'externalChannelId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ThirdPartyLinkSchema['~standard'] },
  response: { '~standard': ThirdPartyLinkSchema['~standard'] },
})

export const deleteYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      linkingToken: 'string',
      type: "'linkUnspecified' | 'channelToStoreLink'",
      'externalChannelId?': 'string',
      'part?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postYoutubeV3ThumbnailsSetHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      videoId: 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  response: { '~standard': ThumbnailSetResponseSchema['~standard'] },
})

export const getYoutubeV3VideoAbuseReportReasonsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hl?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoAbuseReportReasonListResponseSchema['~standard'] },
})

export const getYoutubeV3VideoCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hl?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'regionCode?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoCategoryListResponseSchema['~standard'] },
})

export const getYoutubeV3VideosHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'chart?': "'chartUnspecified' | 'mostPopular'",
      'hl?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'locale?': 'string',
      'maxHeight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 72 & number.integer <= 8192'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'maxWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 72 & number.integer <= 8192'),
      'myRating?': "'none' | 'like' | 'dislike'",
      'onBehalfOfContentOwner?': 'string',
      'pageToken?': 'string',
      'regionCode?': 'string',
      'videoCategoryId?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoListResponseSchema['~standard'] },
})

export const putYoutubeV3VideosHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': VideoSchema['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const postYoutubeV3VideosHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      part: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'autoLevels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'notifySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onBehalfOfContentOwner?': 'string',
      'onBehalfOfContentOwnerChannel?': 'string',
      'stabilize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': VideoSchema['~standard'] },
})

export const deleteYoutubeV3VideosHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})

export const getYoutubeV3VideosGetRatingHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoGetRatingResponseSchema['~standard'] },
})

export const postYoutubeV3VideosRateHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      id: 'string',
      rating: "'none' | 'like' | 'dislike'",
    })['~standard'],
  },
})

export const postYoutubeV3VideosReportAbuseHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': VideoAbuseReportSchema['~standard'] },
})

export const postYoutubeV3WatermarksSetHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      channelId: 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})

export const postYoutubeV3WatermarksUnsetHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      channelId: 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
})
