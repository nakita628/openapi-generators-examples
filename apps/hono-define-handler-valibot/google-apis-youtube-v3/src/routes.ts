import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AbuseTypeSchema = v.partial(v.object({ id: v.string() }))

export type AbuseType = v.InferOutput<typeof AbuseTypeSchema>

export const EntitySchema = v.partial(
  v.object({ id: v.string(), typeId: v.string(), url: v.string() }),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const RelatedEntitySchema = v.partial(v.object({ entity: EntitySchema }))

export type RelatedEntity = v.InferOutput<typeof RelatedEntitySchema>

export const AbuseReportSchema = v.partial(
  v.object({
    abuseTypes: v.array(AbuseTypeSchema),
    description: v.string(),
    relatedEntities: v.array(RelatedEntitySchema),
    subject: EntitySchema,
  }),
)

export type AbuseReport = v.InferOutput<typeof AbuseReportSchema>

export const AccessPolicySchema = v.pipe(
  v.partial(
    v.object({
      allowed: v.pipe(
        v.boolean(),
        v.description(
          'The value of allowed indicates whether the access to the policy is allowed or denied by default.',
        ),
      ),
      exception: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of region codes that identify countries where the default policy do not apply.',
        ),
      ),
    }),
  ),
  v.description('Rights management policy for YouTube resources.'),
)

export type AccessPolicy = v.InferOutput<typeof AccessPolicySchema>

export const ResourceIdSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('The type of the API resource.')),
      playlistId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.',
        ),
      ),
      videoId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.',
        ),
      ),
    }),
  ),
  v.description('A resource id is a generic reference that points to another YouTube resource.'),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ActivityContentDetailsBulletinSchema = v.pipe(
  v.partial(
    v.object({
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information that identifies the resource associated with a bulletin post. @mutable youtube.activities.insert',
        ),
      ),
    }),
  ),
  v.description('Details about a channel bulletin post.'),
)

export type ActivityContentDetailsBulletin = v.InferOutput<
  typeof ActivityContentDetailsBulletinSchema
>

export const ActivityContentDetailsChannelItemSchema = v.pipe(
  v.partial(
    v.object({
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information that identifies the resource that was added to the channel.',
        ),
      ),
    }),
  ),
  v.description('Details about a resource which was added to a channel.'),
)

export type ActivityContentDetailsChannelItem = v.InferOutput<
  typeof ActivityContentDetailsChannelItemSchema
>

export const ActivityContentDetailsCommentSchema = v.pipe(
  v.partial(
    v.object({
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information that identifies the resource associated with the comment.',
        ),
      ),
    }),
  ),
  v.description('Information about a resource that received a comment.'),
)

export type ActivityContentDetailsComment = v.InferOutput<
  typeof ActivityContentDetailsCommentSchema
>

export const ActivityContentDetailsFavoriteSchema = v.pipe(
  v.partial(
    v.object({
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information that identifies the resource that was marked as a favorite.',
        ),
      ),
    }),
  ),
  v.description('Information about a video that was marked as a favorite video.'),
)

export type ActivityContentDetailsFavorite = v.InferOutput<
  typeof ActivityContentDetailsFavoriteSchema
>

export const ActivityContentDetailsLikeSchema = v.pipe(
  v.partial(
    v.object({
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information that identifies the rated resource.',
        ),
      ),
    }),
  ),
  v.description('Information about a resource that received a positive (like) rating.'),
)

export type ActivityContentDetailsLike = v.InferOutput<typeof ActivityContentDetailsLikeSchema>

export const ActivityContentDetailsPlaylistItemSchema = v.pipe(
  v.partial(
    v.object({
      playlistId: v.pipe(
        v.string(),
        v.description('The value that YouTube uses to uniquely identify the playlist.'),
      ),
      playlistItemId: v.pipe(v.string(), v.description('ID of the item within the playlist.')),
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information about the resource that was added to the playlist.',
        ),
      ),
    }),
  ),
  v.description('Information about a new playlist item.'),
)

export type ActivityContentDetailsPlaylistItem = v.InferOutput<
  typeof ActivityContentDetailsPlaylistItemSchema
>

export const ActivityContentDetailsPromotedItemSchema = v.pipe(
  v.partial(
    v.object({
      adTag: v.pipe(
        v.string(),
        v.description('The URL the client should fetch to request a promoted item.'),
      ),
      clickTrackingUrl: v.pipe(
        v.string(),
        v.description(
          'The URL the client should ping to indicate that the user clicked through on this promoted item.',
        ),
      ),
      creativeViewUrl: v.pipe(
        v.string(),
        v.description(
          'The URL the client should ping to indicate that the user was shown this promoted item.',
        ),
      ),
      ctaType: v.pipe(
        v.picklist(['ctaTypeUnspecified', 'visitAdvertiserSite']),
        v.description(
          'The type of call-to-action, a message to the user indicating action that can be taken.',
        ),
      ),
      customCtaButtonText: v.pipe(
        v.string(),
        v.description(
          'The custom call-to-action button text. If specified, it will override the default button text for the cta_type.',
        ),
      ),
      descriptionText: v.pipe(
        v.string(),
        v.description('The text description to accompany the promoted item.'),
      ),
      destinationUrl: v.pipe(
        v.string(),
        v.description(
          "The URL the client should direct the user to, if the user chooses to visit the advertiser's website.",
        ),
      ),
      forecastingUrl: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of forecasting URLs. The client should ping all of these URLs when a promoted item is not available, to indicate that a promoted item could have been shown.',
        ),
      ),
      impressionUrl: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of impression URLs. The client should ping all of these URLs to indicate that the user was shown this promoted item.',
        ),
      ),
      videoId: v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the promoted video.'),
      ),
    }),
  ),
  v.description('Details about a resource which is being promoted.'),
)

export type ActivityContentDetailsPromotedItem = v.InferOutput<
  typeof ActivityContentDetailsPromotedItemSchema
>

export const ActivityContentDetailsRecommendationSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.picklist(['reasonUnspecified', 'videoFavorited', 'videoLiked', 'videoWatched']),
        v.description('The reason that the resource is recommended to the user.'),
      ),
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information that identifies the recommended resource.',
        ),
      ),
      seedResourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The seedResourceId object contains information about the resource that caused the recommendation.',
        ),
      ),
    }),
  ),
  v.description('Information that identifies the recommended resource.'),
)

export type ActivityContentDetailsRecommendation = v.InferOutput<
  typeof ActivityContentDetailsRecommendationSchema
>

export const ActivityContentDetailsSocialSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(v.string(), v.description('The author of the social network post.')),
      imageUrl: v.pipe(v.string(), v.description("An image of the post's author.")),
      referenceUrl: v.pipe(v.string(), v.description('The URL of the social network post.')),
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object encapsulates information that identifies the resource associated with a social network post.',
        ),
      ),
      type: v.pipe(
        v.picklist(['unspecified', 'googlePlus', 'facebook', 'twitter']),
        v.description('The name of the social network.'),
      ),
    }),
  ),
  v.description('Details about a social network post.'),
)

export type ActivityContentDetailsSocial = v.InferOutput<typeof ActivityContentDetailsSocialSchema>

export const ActivityContentDetailsSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The resourceId object contains information that identifies the resource that the user subscribed to.',
        ),
      ),
    }),
  ),
  v.description('Information about a channel that a user subscribed to.'),
)

export type ActivityContentDetailsSubscription = v.InferOutput<
  typeof ActivityContentDetailsSubscriptionSchema
>

export const ActivityContentDetailsUploadSchema = v.pipe(
  v.partial(
    v.object({
      videoId: v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the uploaded video.'),
      ),
    }),
  ),
  v.description('Information about the uploaded video.'),
)

export type ActivityContentDetailsUpload = v.InferOutput<typeof ActivityContentDetailsUploadSchema>

export const ActivityContentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bulletin: v.pipe(
        ActivityContentDetailsBulletinSchema,
        v.description(
          'The bulletin object contains details about a channel bulletin post. This object is only present if the snippet.type is bulletin.',
        ),
      ),
      channelItem: v.pipe(
        ActivityContentDetailsChannelItemSchema,
        v.description(
          'The channelItem object contains details about a resource which was added to a channel. This property is only present if the snippet.type is channelItem.',
        ),
      ),
      comment: v.pipe(
        ActivityContentDetailsCommentSchema,
        v.description(
          'The comment object contains information about a resource that received a comment. This property is only present if the snippet.type is comment.',
        ),
      ),
      favorite: v.pipe(
        ActivityContentDetailsFavoriteSchema,
        v.description(
          'The favorite object contains information about a video that was marked as a favorite video. This property is only present if the snippet.type is favorite.',
        ),
      ),
      like: v.pipe(
        ActivityContentDetailsLikeSchema,
        v.description(
          'The like object contains information about a resource that received a positive (like) rating. This property is only present if the snippet.type is like.',
        ),
      ),
      playlistItem: v.pipe(
        ActivityContentDetailsPlaylistItemSchema,
        v.description(
          'The playlistItem object contains information about a new playlist item. This property is only present if the snippet.type is playlistItem.',
        ),
      ),
      promotedItem: v.pipe(
        ActivityContentDetailsPromotedItemSchema,
        v.description(
          'The promotedItem object contains details about a resource which is being promoted. This property is only present if the snippet.type is promotedItem.',
        ),
      ),
      recommendation: v.pipe(
        ActivityContentDetailsRecommendationSchema,
        v.description(
          'The recommendation object contains information about a recommended resource. This property is only present if the snippet.type is recommendation.',
        ),
      ),
      social: v.pipe(
        ActivityContentDetailsSocialSchema,
        v.description(
          'The social object contains details about a social network post. This property is only present if the snippet.type is social.',
        ),
      ),
      subscription: v.pipe(
        ActivityContentDetailsSubscriptionSchema,
        v.description(
          'The subscription object contains information about a channel that a user subscribed to. This property is only present if the snippet.type is subscription.',
        ),
      ),
      upload: v.pipe(
        ActivityContentDetailsUploadSchema,
        v.description(
          'The upload object contains information about the uploaded video. This property is only present if the snippet.type is upload.',
        ),
      ),
    }),
  ),
  v.description(
    'Details about the content of an activity: the video that was shared, the channel that was subscribed to, etc.',
  ),
)

export type ActivityContentDetails = v.InferOutput<typeof ActivityContentDetailsSchema>

export const ThumbnailSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('(Optional) Height of the thumbnail image.'),
      ),
      url: v.pipe(v.string(), v.description("The thumbnail image's URL.")),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('(Optional) Width of the thumbnail image.'),
      ),
    }),
  ),
  v.description('A thumbnail is an image representing a YouTube resource.'),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

export const ThumbnailDetailsSchema = v.pipe(
  v.partial(
    v.object({
      high: v.pipe(ThumbnailSchema, v.description('The high quality image for this resource.')),
      maxres: v.pipe(
        ThumbnailSchema,
        v.description('The maximum resolution quality image for this resource.'),
      ),
      medium: v.pipe(ThumbnailSchema, v.description('The medium quality image for this resource.')),
      standard: v.pipe(
        ThumbnailSchema,
        v.description('The standard quality image for this resource.'),
      ),
    }),
  ),
  v.description('Internal representation of thumbnails for a YouTube resource.'),
)

export type ThumbnailDetails = v.InferOutput<typeof ThumbnailDetailsSchema>

export const ActivitySnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the channel associated with the activity.',
        ),
      ),
      channelTitle: v.pipe(
        v.string(),
        v.description('Channel title for the channel responsible for this activity'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the resource primarily associated with the activity. @mutable youtube.activities.insert',
        ),
      ),
      groupId: v.pipe(
        v.string(),
        v.description(
          "The group ID associated with the activity. A group ID identifies user events that are associated with the same user and resource. For example, if a user rates a video and marks the same video as a favorite, the entries for those events would have the same group ID in the user's activity feed. In your user interface, you can avoid repetition by grouping events with the same groupId value.",
        ),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the video was uploaded.'),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the resource that is primarily associated with the activity. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the resource primarily associated with the activity.'),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of activity that the resource describes.'),
      ),
    }),
  ),
  v.description(
    'Basic details about an activity, including title, description, thumbnails, activity type and group. Next ID: 12',
  ),
)

export type ActivitySnippet = v.InferOutput<typeof ActivitySnippetSchema>

export const ActivitySchema = v.pipe(
  v.object({
    contentDetails: v.optional(
      v.pipe(
        ActivityContentDetailsSchema,
        v.description(
          "The contentDetails object contains information about the content associated with the activity. For example, if the snippet.type value is videoRated, then the contentDetails object's content identifies the rated video.",
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the activity.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#activity'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#activity".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        ActivitySnippetSchema,
        v.description(
          "The snippet object contains basic details about the activity, including the activity's type and group ID.",
        ),
      ),
    ),
  }),
  v.description(
    'An *activity* resource contains information about an action that a particular channel, or user, has taken on YouTube.The actions reported in activity feeds include rating a video, sharing a video, marking a video as a favorite, commenting on a video, uploading a video, and so forth. Each activity resource identifies the type of action, the channel associated with the action, and the resource(s) associated with the action, such as the video that was rated or uploaded.',
  ),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const PageInfoSchema = v.pipe(
  v.partial(
    v.object({
      resultsPerPage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of results included in the API response.'),
      ),
      totalResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of results in the result set.'),
      ),
    }),
  ),
  v.description(
    'Paging details for lists of resources, including total number of items available and number of resources returned in a single page.',
  ),
)

export type PageInfo = v.InferOutput<typeof PageInfoSchema>

export const TokenPaginationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Stub token pagination template to suppress results.'),
)

export type TokenPagination = v.InferOutput<typeof TokenPaginationSchema>

export const ActivityListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(v.array(ActivitySchema)),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#activityListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#activityListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type ActivityListResponse = v.InferOutput<typeof ActivityListResponseSchema>

export const CaptionSnippetSchema = v.pipe(
  v.partial(
    v.object({
      audioTrackType: v.pipe(
        v.picklist(['unknown', 'primary', 'commentary', 'descriptive']),
        v.description('The type of audio track associated with the caption track.'),
      ),
      failureReason: v.pipe(
        v.picklist(['unknownFormat', 'unsupportedFormat', 'processingFailed']),
        v.description(
          "The reason that YouTube failed to process the caption track. This property is only present if the state property's value is failed.",
        ),
      ),
      isAutoSynced: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether YouTube synchronized the caption track to the audio track in the video. The value will be true if a sync was explicitly requested when the caption track was uploaded. For example, when calling the captions.insert or captions.update methods, you can set the sync parameter to true to instruct YouTube to sync the uploaded track to the video. If the value is false, YouTube uses the time codes in the uploaded caption track to determine when to display captions.',
        ),
      ),
      isCC: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is false.',
        ),
      ),
      isDraft: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the caption track is a draft. If the value is true, then the track is not publicly visible. The default value is false. @mutable youtube.captions.insert youtube.captions.update',
        ),
      ),
      isEasyReader: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is false.',
        ),
      ),
      isLarge: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the caption track uses large text for the vision-impaired. The default value is false.',
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the caption track. The property value is a BCP-47 language tag.',
        ),
      ),
      lastUpdated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the caption track was last updated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the caption track. The name is intended to be visible to the user as an option during playback.',
        ),
      ),
      status: v.pipe(
        v.picklist(['serving', 'syncing', 'failed']),
        v.description("The caption track's status."),
      ),
      trackKind: v.pipe(
        v.picklist(['standard', 'ASR', 'forced']),
        v.description("The caption track's type."),
      ),
      videoId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the video associated with the caption track. @mutable youtube.captions.insert',
        ),
      ),
    }),
  ),
  v.description('Basic details about a caption track, such as its language and name.'),
)

export type CaptionSnippet = v.InferOutput<typeof CaptionSnippetSchema>

export const CaptionSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the caption track.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#caption'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#caption".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        CaptionSnippetSchema,
        v.description('The snippet object contains basic details about the caption.'),
      ),
    ),
  }),
  v.description(
    'A *caption* resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.',
  ),
)

export type Caption = v.InferOutput<typeof CaptionSchema>

export const CaptionListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(CaptionSchema),
      v.description('A list of captions that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#captionListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#captionListResponse".',
    ),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type CaptionListResponse = v.InferOutput<typeof CaptionListResponseSchema>

export const IngestionInfoSchema = v.pipe(
  v.partial(
    v.object({
      backupIngestionAddress: v.pipe(
        v.string(),
        v.description(
          'The backup ingestion URL that you should use to stream video to YouTube. You have the option of simultaneously streaming the content that you are sending to the ingestionAddress to this URL.',
        ),
      ),
      ingestionAddress: v.pipe(
        v.string(),
        v.description(
          'The primary ingestion URL that you should use to stream video to YouTube. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or you may need to concatenate them in the following format: *STREAM_URL/STREAM_NAME* ',
        ),
      ),
      rtmpsBackupIngestionAddress: v.pipe(
        v.string(),
        v.description(
          'This ingestion url may be used instead of backupIngestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
        ),
      ),
      rtmpsIngestionAddress: v.pipe(
        v.string(),
        v.description(
          'This ingestion url may be used instead of ingestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
        ),
      ),
      streamName: v.pipe(
        v.string(),
        v.description('The stream name that YouTube assigns to the video stream.'),
      ),
    }),
  ),
  v.description('Describes information necessary for ingesting an RTMP, HTTP, or SRT stream.'),
)

export type IngestionInfo = v.InferOutput<typeof IngestionInfoSchema>

export const CdnSettingsSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(
        v.string(),
        v.description('The format of the video stream that you are sending to Youtube. '),
        v.metadata({ deprecated: true }),
      ),
      frameRate: v.pipe(
        v.picklist(['30fps', '60fps', 'variable']),
        v.description('The frame rate of the inbound video data.'),
      ),
      ingestionInfo: v.pipe(
        IngestionInfoSchema,
        v.description(
          'The ingestionInfo object contains information that YouTube provides that you need to transmit your RTMP or HTTP stream to YouTube.',
        ),
      ),
      ingestionType: v.pipe(
        v.picklist(['rtmp', 'dash', 'webrtc', 'hls']),
        v.description(' The method or protocol used to transmit the video stream.'),
      ),
      resolution: v.pipe(
        v.picklist(['240p', '360p', '480p', '720p', '1080p', '1440p', '2160p', 'variable']),
        v.description('The resolution of the inbound video data.'),
      ),
    }),
  ),
  v.description('Brief description of the live stream cdn settings.'),
)

export type CdnSettings = v.InferOutput<typeof CdnSettingsSchema>

export const ChannelAuditDetailsSchema = v.pipe(
  v.partial(
    v.object({
      communityGuidelinesGoodStanding: v.pipe(
        v.boolean(),
        v.description('Whether or not the channel respects the community guidelines.'),
      ),
      contentIdClaimsGoodStanding: v.pipe(
        v.boolean(),
        v.description('Whether or not the channel has any unresolved claims.'),
      ),
      copyrightStrikesGoodStanding: v.pipe(
        v.boolean(),
        v.description('Whether or not the channel has any copyright strikes.'),
      ),
    }),
  ),
  v.description(
    'The auditDetails object encapsulates channel data that is relevant for YouTube Partners during the audit process.',
  ),
)

export type ChannelAuditDetails = v.InferOutput<typeof ChannelAuditDetailsSchema>

export const ChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(v.string(), v.description('The country of the channel.')),
      defaultLanguage: v.string(),
      defaultTab: v.pipe(
        v.string(),
        v.description('Which content tab users should see when viewing the channel.'),
        v.metadata({ deprecated: true }),
      ),
      description: v.pipe(v.string(), v.description('Specifies the channel description.')),
      featuredChannelsTitle: v.pipe(
        v.string(),
        v.description('Title for the featured channels tab.'),
        v.metadata({ deprecated: true }),
      ),
      featuredChannelsUrls: v.pipe(
        v.array(v.string()),
        v.description('The list of featured channels.'),
        v.metadata({ deprecated: true }),
      ),
      keywords: v.pipe(
        v.string(),
        v.description('Lists keywords associated with the channel, comma-separated.'),
      ),
      moderateComments: v.pipe(
        v.boolean(),
        v.description(
          'Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.',
        ),
      ),
      profileColor: v.pipe(
        v.string(),
        v.description('A prominent color that can be rendered on this channel page.'),
        v.metadata({ deprecated: true }),
      ),
      showBrowseView: v.pipe(
        v.boolean(),
        v.description('Whether the tab to browse the videos should be displayed.'),
        v.metadata({ deprecated: true }),
      ),
      showRelatedChannels: v.pipe(
        v.boolean(),
        v.description('Whether related channels should be proposed.'),
        v.metadata({ deprecated: true }),
      ),
      title: v.pipe(v.string(), v.description('Specifies the channel title.')),
      trackingAnalyticsAccountId: v.pipe(
        v.string(),
        v.description(
          'The ID for a Google Analytics account to track and measure traffic to the channels.',
        ),
      ),
      unsubscribedTrailer: v.pipe(
        v.string(),
        v.description('The trailer of the channel, for users that are not subscribers.'),
      ),
    }),
  ),
  v.description('Branding properties for the channel view.'),
)

export type ChannelSettings = v.InferOutput<typeof ChannelSettingsSchema>

export const PropertyValueSchema = v.pipe(
  v.partial(
    v.object({
      property: v.pipe(v.string(), v.description('A property.')),
      value: v.pipe(v.string(), v.description("The property's value.")),
    }),
  ),
  v.description('A pair Property / Value.'),
)

export type PropertyValue = v.InferOutput<typeof PropertyValueSchema>

export const LanguageTagSchema = v.partial(v.object({ value: v.string() }))

export type LanguageTag = v.InferOutput<typeof LanguageTagSchema>

export const LocalizedStringSchema = v.partial(
  v.object({ language: v.string(), value: v.string() }),
)

export type LocalizedString = v.InferOutput<typeof LocalizedStringSchema>

export const LocalizedPropertySchema = v.partial(
  v.object({
    defaultLanguage: v.pipe(
      LanguageTagSchema,
      v.description('The language of the default property.'),
    ),
    localized: v.array(LocalizedStringSchema),
  }),
)

export type LocalizedProperty = v.InferOutput<typeof LocalizedPropertySchema>

export const ImageSettingsSchema = v.pipe(
  v.partial(
    v.object({
      backgroundImageUrl: v.pipe(
        LocalizedPropertySchema,
        v.description(
          'The URL for the background image shown on the video watch page. The image should be 1200px by 615px, with a maximum file size of 128k.',
        ),
        v.metadata({ deprecated: true }),
      ),
      bannerExternalUrl: v.pipe(
        v.string(),
        v.description(
          'This is generated when a ChannelBanner.Insert request has succeeded for the given channel.',
        ),
      ),
      bannerImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Desktop size (1060x175).'),
        v.metadata({ deprecated: true }),
      ),
      bannerMobileExtraHdImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Mobile size high resolution (1440x395).'),
        v.metadata({ deprecated: true }),
      ),
      bannerMobileHdImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Mobile size high resolution (1280x360).'),
        v.metadata({ deprecated: true }),
      ),
      bannerMobileImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Mobile size (640x175).'),
        v.metadata({ deprecated: true }),
      ),
      bannerMobileLowImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Mobile size low resolution (320x88).'),
        v.metadata({ deprecated: true }),
      ),
      bannerMobileMediumHdImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Mobile size medium/high resolution (960x263).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTabletExtraHdImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Tablet size extra high resolution (2560x424).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTabletHdImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Tablet size high resolution (2276x377).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTabletImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Tablet size (1707x283).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTabletLowImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. Tablet size low resolution (1138x188).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTvHighImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. TV size high resolution (1920x1080).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTvImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. TV size extra high resolution (2120x1192).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTvLowImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. TV size low resolution (854x480).'),
        v.metadata({ deprecated: true }),
      ),
      bannerTvMediumImageUrl: v.pipe(
        v.string(),
        v.description('Banner image. TV size medium resolution (1280x720).'),
        v.metadata({ deprecated: true }),
      ),
      largeBrandedBannerImageImapScript: v.pipe(
        LocalizedPropertySchema,
        v.description('The image map script for the large banner image.'),
        v.metadata({ deprecated: true }),
      ),
      largeBrandedBannerImageUrl: v.pipe(
        LocalizedPropertySchema,
        v.description(
          'The URL for the 854px by 70px image that appears below the video player in the expanded video view of the video watch page.',
        ),
        v.metadata({ deprecated: true }),
      ),
      smallBrandedBannerImageImapScript: v.pipe(
        LocalizedPropertySchema,
        v.description('The image map script for the small banner image.'),
        v.metadata({ deprecated: true }),
      ),
      smallBrandedBannerImageUrl: v.pipe(
        LocalizedPropertySchema,
        v.description(
          'The URL for the 640px by 70px banner image that appears below the video player in the default view of the video watch page. The URL for the image that appears above the top-left corner of the video player. This is a 25-pixel-high image with a flexible width that cannot exceed 170 pixels.',
        ),
        v.metadata({ deprecated: true }),
      ),
      trackingImageUrl: v.pipe(
        v.string(),
        v.description(
          'The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.',
        ),
        v.metadata({ deprecated: true }),
      ),
      watchIconImageUrl: v.pipe(v.string(), v.metadata({ deprecated: true })),
    }),
  ),
  v.description('Branding properties for images associated with the channel.'),
)

export type ImageSettings = v.InferOutput<typeof ImageSettingsSchema>

export const WatchSettingsSchema = v.pipe(
  v.partial(
    v.object({
      backgroundColor: v.pipe(
        v.string(),
        v.description("The text color for the video watch page's branded area."),
      ),
      featuredPlaylistId: v.pipe(
        v.string(),
        v.description(
          'An ID that uniquely identifies a playlist that displays next to the video player.',
        ),
      ),
      textColor: v.pipe(
        v.string(),
        v.description("The background color for the video watch page's branded area."),
      ),
    }),
  ),
  v.description('Branding properties for the watch. All deprecated.'),
)

export type WatchSettings = v.InferOutput<typeof WatchSettingsSchema>

export const ChannelBrandingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      channel: v.pipe(
        ChannelSettingsSchema,
        v.description('Branding properties for the channel view.'),
      ),
      hints: v.pipe(
        v.array(PropertyValueSchema),
        v.description('Additional experimental branding properties.'),
        v.metadata({ deprecated: true }),
      ),
      image: v.pipe(ImageSettingsSchema, v.description('Branding properties for branding images.')),
      watch: v.pipe(
        WatchSettingsSchema,
        v.description('Branding properties for the watch page.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Branding properties of a YouTube channel.'),
)

export type ChannelBrandingSettings = v.InferOutput<typeof ChannelBrandingSettingsSchema>

export const ChannelContentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      relatedPlaylists: v.partial(
        v.object({
          favorites: v.pipe(
            v.string(),
            v.description(
              'The ID of the playlist that contains the channel"s favorite videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            ),
            v.metadata({ deprecated: true }),
          ),
          likes: v.pipe(
            v.string(),
            v.description(
              'The ID of the playlist that contains the channel"s liked videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            ),
          ),
          uploads: v.pipe(
            v.string(),
            v.description(
              'The ID of the playlist that contains the channel"s uploaded videos. Use the videos.insert method to upload new videos and the videos.delete method to delete previously uploaded videos.',
            ),
          ),
          watchHistory: v.pipe(
            v.string(),
            v.description(
              'The ID of the playlist that contains the channel"s watch history. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            ),
            v.metadata({ deprecated: true }),
          ),
          watchLater: v.pipe(
            v.string(),
            v.description(
              'The ID of the playlist that contains the channel"s watch later playlist. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            ),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    }),
  ),
  v.description('Details about the content of a channel.'),
)

export type ChannelContentDetails = v.InferOutput<typeof ChannelContentDetailsSchema>

export const ChannelContentOwnerDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contentOwner: v.pipe(
        v.string(),
        v.description('The ID of the content owner linked to the channel.'),
      ),
      timeLinked: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the channel was linked to the content owner.'),
      ),
    }),
  ),
  v.description(
    'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
  ),
)

export type ChannelContentOwnerDetails = v.InferOutput<typeof ChannelContentOwnerDetailsSchema>

export const ChannelConversionPingSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.picklist(['subscribe', 'unsubscribe', 'cview']),
        v.description('Defines the context of the ping.'),
      ),
      conversionUrl: v.pipe(
        v.string(),
        v.description(
          "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
        ),
      ),
    }),
  ),
  v.description(
    'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
  ),
)

export type ChannelConversionPing = v.InferOutput<typeof ChannelConversionPingSchema>

export const ChannelConversionPingsSchema = v.pipe(
  v.partial(
    v.object({
      pings: v.pipe(
        v.array(ChannelConversionPingSchema),
        v.description(
          'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
        ),
      ),
    }),
  ),
  v.description(
    'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
  ),
)

export type ChannelConversionPings = v.InferOutput<typeof ChannelConversionPingsSchema>

export const ChannelLocalizationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description("The localized strings for channel's description."),
      ),
      title: v.pipe(v.string(), v.description("The localized strings for channel's title.")),
    }),
  ),
  v.description('Channel localization setting'),
)

export type ChannelLocalization = v.InferOutput<typeof ChannelLocalizationSchema>

export const ChannelSnippetSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(v.string(), v.description('The country of the channel.')),
      customUrl: v.pipe(v.string(), v.description('The custom url of the channel.')),
      defaultLanguage: v.pipe(
        v.string(),
        v.description("The language of the channel's default title and description."),
      ),
      description: v.pipe(v.string(), v.description('The description of the channel.')),
      localized: v.pipe(
        ChannelLocalizationSchema,
        v.description('Localized title and description, read-only.'),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the channel was created.'),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail. When displaying thumbnails in your application, make sure that your code uses the image URLs exactly as they are returned in API responses. For example, your application should not use the http domain instead of the https domain in a URL returned in an API response. Beginning in July 2018, channel thumbnail URLs will only be available in the https domain, which is how the URLs appear in API responses. After that time, you might see broken images in your application if it tries to load YouTube images from the http domain. Thumbnail images might be empty for newly created channels and might take up to one day to populate.',
        ),
      ),
      title: v.pipe(v.string(), v.description("The channel's title.")),
    }),
  ),
  v.description('Basic details about a channel, including title, description and thumbnails.'),
)

export type ChannelSnippet = v.InferOutput<typeof ChannelSnippetSchema>

export const ChannelStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      commentCount: v.pipe(v.string(), v.description('The number of comments for the channel.')),
      hiddenSubscriberCount: v.pipe(
        v.boolean(),
        v.description('Whether or not the number of subscribers is shown for this user.'),
      ),
      subscriberCount: v.pipe(
        v.string(),
        v.description('The number of subscribers that the channel has.'),
      ),
      videoCount: v.pipe(
        v.string(),
        v.description('The number of videos uploaded to the channel.'),
      ),
      viewCount: v.pipe(
        v.string(),
        v.description('The number of times the channel has been viewed.'),
      ),
    }),
  ),
  v.description(
    'Statistics about a channel: number of subscribers, number of videos in the channel, etc.',
  ),
)

export type ChannelStatistics = v.InferOutput<typeof ChannelStatisticsSchema>

export const ChannelStatusSchema = v.pipe(
  v.partial(
    v.object({
      isLinked: v.pipe(
        v.boolean(),
        v.description(
          "If true, then the user is linked to either a YouTube username or G+ account. Otherwise, the user doesn't have a public YouTube identity.",
        ),
      ),
      longUploadsStatus: v.pipe(
        v.picklist(['longUploadsUnspecified', 'allowed', 'eligible', 'disallowed']),
        v.description(
          'The long uploads status of this channel. See https://support.google.com/youtube/answer/71673 for more information.',
        ),
      ),
      madeForKids: v.boolean(),
      privacyStatus: v.pipe(
        v.picklist(['public', 'unlisted', 'private']),
        v.description('Privacy status of the channel.'),
      ),
      selfDeclaredMadeForKids: v.boolean(),
    }),
  ),
  v.description('JSON template for the status part of a channel.'),
)

export type ChannelStatus = v.InferOutput<typeof ChannelStatusSchema>

export const ChannelTopicDetailsSchema = v.pipe(
  v.partial(
    v.object({
      topicCategories: v.pipe(
        v.array(v.string()),
        v.description("A list of Wikipedia URLs that describe the channel's content."),
      ),
      topicIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of Freebase topic IDs associated with the channel. You can retrieve information about each topic using the Freebase Topic API.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Freebase topic information related to the channel.'),
)

export type ChannelTopicDetails = v.InferOutput<typeof ChannelTopicDetailsSchema>

export const ChannelSchema = v.pipe(
  v.object({
    auditDetails: v.optional(
      v.pipe(
        ChannelAuditDetailsSchema,
        v.description(
          'The auditionDetails object encapsulates channel data that is relevant for YouTube Partners during the audition process.',
        ),
      ),
    ),
    brandingSettings: v.optional(
      v.pipe(
        ChannelBrandingSettingsSchema,
        v.description(
          'The brandingSettings object encapsulates information about the branding of the channel.',
        ),
      ),
    ),
    contentDetails: v.optional(
      v.pipe(
        ChannelContentDetailsSchema,
        v.description(
          "The contentDetails object encapsulates information about the channel's content.",
        ),
      ),
    ),
    contentOwnerDetails: v.optional(
      v.pipe(
        ChannelContentOwnerDetailsSchema,
        v.description(
          'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
        ),
      ),
    ),
    conversionPings: v.optional(
      v.pipe(
        ChannelConversionPingsSchema,
        v.description(
          'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the channel.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#channel'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
      ),
    ),
    localizations: v.optional(
      v.pipe(
        v.record(v.string(), ChannelLocalizationSchema),
        v.description('Localizations for different languages'),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        ChannelSnippetSchema,
        v.description(
          'The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.',
        ),
      ),
    ),
    statistics: v.optional(
      v.pipe(
        ChannelStatisticsSchema,
        v.description('The statistics object encapsulates statistics for the channel.'),
      ),
    ),
    status: v.optional(
      v.pipe(
        ChannelStatusSchema,
        v.description(
          'The status object encapsulates information about the privacy status of the channel.',
        ),
      ),
    ),
    topicDetails: v.optional(
      v.pipe(
        ChannelTopicDetailsSchema,
        v.description(
          'The topicDetails object encapsulates information about Freebase topics associated with the channel.',
        ),
      ),
    ),
  }),
  v.description('A *channel* resource contains information about a YouTube channel.'),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelBannerResourceSchema = v.pipe(
  v.object({
    etag: v.optional(v.string()),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#channelBannerResource'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channelBannerResource".',
      ),
    ),
    url: v.optional(v.pipe(v.string(), v.description('The URL of this banner image.'))),
  }),
  v.description('A channel banner returned as the response to a channel_banner.insert call.'),
)

export type ChannelBannerResource = v.InferOutput<typeof ChannelBannerResourceSchema>

export const ChannelListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(v.array(ChannelSchema)),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#channelListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channelListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type ChannelListResponse = v.InferOutput<typeof ChannelListResponseSchema>

export const ChannelProfileDetailsSchema = v.partial(
  v.object({
    channelId: v.pipe(v.string(), v.description('The YouTube channel ID.')),
    channelUrl: v.pipe(v.string(), v.description("The channel's URL.")),
    displayName: v.pipe(v.string(), v.description("The channel's display name.")),
    profileImageUrl: v.pipe(v.string(), v.description("The channels's avatar URL.")),
  }),
)

export type ChannelProfileDetails = v.InferOutput<typeof ChannelProfileDetailsSchema>

export const ChannelSectionContentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      channels: v.pipe(
        v.array(v.string()),
        v.description('The channel ids for type multiple_channels.'),
      ),
      playlists: v.pipe(
        v.array(v.string()),
        v.description(
          'The playlist ids for type single_playlist and multiple_playlists. For singlePlaylist, only one playlistId is allowed.',
        ),
      ),
    }),
  ),
  v.description('Details about a channelsection, including playlists and channels.'),
)

export type ChannelSectionContentDetails = v.InferOutput<typeof ChannelSectionContentDetailsSchema>

export const ChannelSectionLocalizationSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.string(),
        v.description("The localized strings for channel section's title."),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('ChannelSection localization setting'),
)

export type ChannelSectionLocalization = v.InferOutput<typeof ChannelSectionLocalizationSchema>

export const ChannelSectionSnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the channel that published the channel section.',
        ),
      ),
      defaultLanguage: v.pipe(
        v.string(),
        v.description("The language of the channel section's default title and description."),
        v.metadata({ deprecated: true }),
      ),
      localized: v.pipe(
        ChannelSectionLocalizationSchema,
        v.description('Localized title, read-only.'),
        v.metadata({ deprecated: true }),
      ),
      position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The position of the channel section in the channel.'),
      ),
      style: v.pipe(
        v.picklist(['channelsectionStyleUnspecified', 'horizontalRow', 'verticalList']),
        v.description('The style of the channel section.'),
        v.metadata({ deprecated: true }),
      ),
      title: v.pipe(
        v.string(),
        v.description("The channel section's title for multiple_playlists and multiple_channels."),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of the channel section.'),
      ),
    }),
  ),
  v.description('Basic details about a channel section, including title, style and position.'),
)

export type ChannelSectionSnippet = v.InferOutput<typeof ChannelSectionSnippetSchema>

export const ChannelSectionTargetingSchema = v.pipe(
  v.partial(
    v.object({
      countries: v.pipe(
        v.array(v.string()),
        v.description('The country the channel section is targeting.'),
        v.metadata({ deprecated: true }),
      ),
      languages: v.pipe(
        v.array(v.string()),
        v.description('The language the channel section is targeting.'),
        v.metadata({ deprecated: true }),
      ),
      regions: v.pipe(
        v.array(v.string()),
        v.description('The region the channel section is targeting.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('ChannelSection targeting setting.'),
)

export type ChannelSectionTargeting = v.InferOutput<typeof ChannelSectionTargetingSchema>

export const ChannelSectionSchema = v.object({
  contentDetails: v.optional(
    v.pipe(
      ChannelSectionContentDetailsSchema,
      v.description(
        'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
      ),
    ),
  ),
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID that YouTube uses to uniquely identify the channel section.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#channelSection'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
    ),
  ),
  localizations: v.optional(
    v.pipe(
      v.record(v.string(), ChannelSectionLocalizationSchema),
      v.description('Localizations for different languages'),
      v.metadata({ deprecated: true }),
    ),
  ),
  snippet: v.optional(
    v.pipe(
      ChannelSectionSnippetSchema,
      v.description(
        'The snippet object contains basic details about the channel section, such as its type, style and title.',
      ),
    ),
  ),
  targeting: v.optional(
    v.pipe(
      ChannelSectionTargetingSchema,
      v.description(
        'The targeting object contains basic targeting settings about the channel section.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type ChannelSection = v.InferOutput<typeof ChannelSectionSchema>

export const ChannelSectionListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(ChannelSectionSchema),
      v.description('A list of ChannelSections that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#channelSectionListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSectionListResponse".',
    ),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type ChannelSectionListResponse = v.InferOutput<typeof ChannelSectionListResponseSchema>

export const ChannelToStoreLinkDetailsBillingDetailsSchema = v.pipe(
  v.partial(
    v.object({
      billingStatus: v.pipe(
        v.picklist([
          'billingStatusUnspecified',
          'billingStatusPending',
          'billingStatusActive',
          'billingStatusInactive',
        ]),
        v.description('The current billing profile status.'),
      ),
    }),
  ),
  v.description('Information specific to billing.'),
)

export type ChannelToStoreLinkDetailsBillingDetails = v.InferOutput<
  typeof ChannelToStoreLinkDetailsBillingDetailsSchema
>

export const ChannelToStoreLinkDetailsSchema = v.pipe(
  v.partial(
    v.object({
      billingDetails: v.pipe(
        ChannelToStoreLinkDetailsBillingDetailsSchema,
        v.description('Information specific to billing (read-only).'),
      ),
      merchantId: v.pipe(v.string(), v.description('Google Merchant Center id of the store.')),
      storeName: v.pipe(v.string(), v.description('Name of the store.')),
      storeUrl: v.pipe(v.string(), v.description('Landing page of the store.')),
    }),
  ),
  v.description(
    'Information specific to a store on a merchandising platform linked to a YouTube channel.',
  ),
)

export type ChannelToStoreLinkDetails = v.InferOutput<typeof ChannelToStoreLinkDetailsSchema>

export const CommentSnippetAuthorChannelIdSchema = v.pipe(
  v.partial(v.object({ value: v.string() })),
  v.description("The id of the author's YouTube channel, if any."),
)

export type CommentSnippetAuthorChannelId = v.InferOutput<
  typeof CommentSnippetAuthorChannelIdSchema
>

export const CommentSnippetSchema = v.pipe(
  v.partial(
    v.object({
      authorChannelId: CommentSnippetAuthorChannelIdSchema,
      authorChannelUrl: v.pipe(
        v.string(),
        v.description("Link to the author's YouTube channel, if any."),
      ),
      authorDisplayName: v.pipe(
        v.string(),
        v.description('The name of the user who posted the comment.'),
      ),
      authorProfileImageUrl: v.pipe(
        v.string(),
        v.description('The URL for the avatar of the user who posted the comment.'),
      ),
      canRate: v.pipe(
        v.boolean(),
        v.description('Whether the current viewer can rate this comment.'),
      ),
      channelId: v.pipe(
        v.string(),
        v.description(
          "The id of the corresponding YouTube channel. In case of a channel comment this is the channel the comment refers to. In case of a video comment it's the video's channel.",
        ),
      ),
      likeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The total number of likes this comment has received.'),
      ),
      moderationStatus: v.pipe(
        v.picklist(['published', 'heldForReview', 'likelySpam', 'rejected']),
        v.description(
          "The comment's moderation status. Will not be set if the comments were requested through the id filter.",
        ),
      ),
      parentId: v.pipe(
        v.string(),
        v.description('The unique id of the parent comment, only set for replies.'),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the comment was originally published.'),
      ),
      textDisplay: v.pipe(
        v.string(),
        v.description(
          "The comment's text. The format is either plain text or HTML dependent on what has been requested. Even the plain text representation may differ from the text originally posted in that it may replace video links with video titles etc.",
        ),
      ),
      textOriginal: v.pipe(
        v.string(),
        v.description(
          "The comment's original raw text as initially posted or last updated. The original text will only be returned if it is accessible to the viewer, which is only guaranteed if the viewer is the comment's author.",
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the comment was last updated.'),
      ),
      videoId: v.pipe(
        v.string(),
        v.description('The ID of the video the comment refers to, if any.'),
      ),
      viewerRating: v.pipe(
        v.picklist(['none', 'like', 'dislike']),
        v.description(
          'The rating the viewer has given to this comment. For the time being this will never return RATE_TYPE_DISLIKE and instead return RATE_TYPE_NONE. This may change in the future.',
        ),
      ),
    }),
  ),
  v.description('Basic details about a comment, such as its author and text.'),
)

export type CommentSnippet = v.InferOutput<typeof CommentSnippetSchema>

export const CommentSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the comment.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#comment'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        CommentSnippetSchema,
        v.description('The snippet object contains basic details about the comment.'),
      ),
    ),
  }),
  v.description('A *comment* represents a single YouTube comment.'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(CommentSchema),
      v.description('A list of comments that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#commentListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#commentListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type CommentListResponse = v.InferOutput<typeof CommentListResponseSchema>

export const CommentThreadRepliesSchema = v.pipe(
  v.partial(
    v.object({
      comments: v.pipe(
        v.array(CommentSchema),
        v.description(
          'A limited number of replies. Unless the number of replies returned equals total_reply_count in the snippet the returned replies are only a subset of the total number of replies.',
        ),
      ),
    }),
  ),
  v.description('Comments written in (direct or indirect) reply to the top level comment.'),
)

export type CommentThreadReplies = v.InferOutput<typeof CommentThreadRepliesSchema>

export const CommentThreadSnippetSchema = v.pipe(
  v.partial(
    v.object({
      canReply: v.pipe(
        v.boolean(),
        v.description(
          'Whether the current viewer of the thread can reply to it. This is viewer specific - other viewers may see a different value for this field.',
        ),
      ),
      channelId: v.pipe(
        v.string(),
        v.description(
          "The YouTube channel the comments in the thread refer to or the channel with the video the comments refer to. If video_id isn't set the comments refer to the channel itself.",
        ),
      ),
      isPublic: v.pipe(
        v.boolean(),
        v.description(
          'Whether the thread (and therefore all its comments) is visible to all YouTube users.',
        ),
      ),
      topLevelComment: v.pipe(
        CommentSchema,
        v.description('The top level comment of this thread.'),
      ),
      totalReplyCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The total number of replies (not including the top level comment).'),
      ),
      videoId: v.pipe(
        v.string(),
        v.description(
          'The ID of the video the comments refer to, if any. No video_id implies a channel discussion comment.',
        ),
      ),
    }),
  ),
  v.description('Basic details about a comment thread.'),
)

export type CommentThreadSnippet = v.InferOutput<typeof CommentThreadSnippetSchema>

export const CommentThreadSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the comment thread.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#commentThread'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
      ),
    ),
    replies: v.optional(
      v.pipe(
        CommentThreadRepliesSchema,
        v.description(
          'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
        ),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        CommentThreadSnippetSchema,
        v.description(
          'The snippet object contains basic details about the comment thread and also the top level comment.',
        ),
      ),
    ),
  }),
  v.description(
    'A *comment thread* represents information that applies to a top level comment and all its replies. It can also include the top level comment itself and some of the replies.',
  ),
)

export type CommentThread = v.InferOutput<typeof CommentThreadSchema>

export const CommentThreadListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(CommentThreadSchema),
      v.description('A list of comment threads that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#commentThreadListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThreadListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type CommentThreadListResponse = v.InferOutput<typeof CommentThreadListResponseSchema>

export const ContentRatingSchema = v.pipe(
  v.partial(
    v.object({
      acbRating: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
        ),
      ),
      agcomRating: v.pipe(
        v.picklist(['agcomUnspecified', 'agcomT', 'agcomVm14', 'agcomVm18', 'agcomUnrated']),
        v.description(
          "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
        ),
      ),
      anatelRating: v.pipe(
        v.picklist([
          'anatelUnspecified',
          'anatelF',
          'anatelI',
          'anatelI7',
          'anatelI10',
          'anatelI12',
          'anatelR',
          'anatelA',
          'anatelUnrated',
        ]),
        v.description(
          "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
        ),
      ),
      bbfcRating: v.pipe(
        v.picklist([
          'bbfcUnspecified',
          'bbfcU',
          'bbfcPg',
          'bbfc12a',
          'bbfc12',
          'bbfc15',
          'bbfc18',
          'bbfcR18',
          'bbfcUnrated',
        ]),
        v.description("The video's British Board of Film Classification (BBFC) rating."),
      ),
      bfvcRating: v.pipe(
        v.picklist([
          'bfvcUnspecified',
          'bfvcG',
          'bfvcE',
          'bfvc13',
          'bfvc15',
          'bfvc18',
          'bfvc20',
          'bfvcB',
          'bfvcUnrated',
        ]),
        v.description("The video's rating from Thailand's Board of Film and Video Censors."),
      ),
      bmukkRating: v.pipe(
        v.picklist([
          'bmukkUnspecified',
          'bmukkAa',
          'bmukk6',
          'bmukk8',
          'bmukk10',
          'bmukk12',
          'bmukk14',
          'bmukk16',
          'bmukkUnrated',
        ]),
        v.description(
          "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
        ),
      ),
      catvRating: v.pipe(
        v.picklist([
          'catvUnspecified',
          'catvC',
          'catvC8',
          'catvG',
          'catvPg',
          'catv14plus',
          'catv18plus',
          'catvUnrated',
          'catvE',
        ]),
        v.description(
          "Rating system for Canadian TV - Canadian TV Classification System The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
        ),
      ),
      catvfrRating: v.pipe(
        v.picklist([
          'catvfrUnspecified',
          'catvfrG',
          'catvfr8plus',
          'catvfr13plus',
          'catvfr16plus',
          'catvfr18plus',
          'catvfrUnrated',
          'catvfrE',
        ]),
        v.description(
          "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
        ),
      ),
      cbfcRating: v.pipe(
        v.picklist([
          'cbfcUnspecified',
          'cbfcU',
          'cbfcUA',
          'cbfcUA7plus',
          'cbfcUA13plus',
          'cbfcUA16plus',
          'cbfcA',
          'cbfcS',
          'cbfcUnrated',
        ]),
        v.description("The video's Central Board of Film Certification (CBFC - India) rating."),
      ),
      cccRating: v.pipe(
        v.picklist([
          'cccUnspecified',
          'cccTe',
          'ccc6',
          'ccc14',
          'ccc18',
          'ccc18v',
          'ccc18s',
          'cccUnrated',
        ]),
        v.description("The video's Consejo de Calificación Cinematográfica (Chile) rating."),
      ),
      cceRating: v.pipe(
        v.picklist([
          'cceUnspecified',
          'cceM4',
          'cceM6',
          'cceM12',
          'cceM16',
          'cceM18',
          'cceUnrated',
          'cceM14',
        ]),
        v.description(
          "The video's rating from Portugal's Comissão de Classificação de Espect´culos.",
        ),
      ),
      chfilmRating: v.pipe(
        v.picklist([
          'chfilmUnspecified',
          'chfilm0',
          'chfilm6',
          'chfilm12',
          'chfilm16',
          'chfilm18',
          'chfilmUnrated',
        ]),
        v.description("The video's rating in Switzerland."),
      ),
      chvrsRating: v.pipe(
        v.picklist([
          'chvrsUnspecified',
          'chvrsG',
          'chvrsPg',
          'chvrs14a',
          'chvrs18a',
          'chvrsR',
          'chvrsE',
          'chvrsUnrated',
        ]),
        v.description("The video's Canadian Home Video Rating System (CHVRS) rating."),
      ),
      cicfRating: v.pipe(
        v.picklist(['cicfUnspecified', 'cicfE', 'cicfKtEa', 'cicfKntEna', 'cicfUnrated']),
        v.description("The video's rating from the Commission de Contrôle des Films (Belgium)."),
      ),
      cnaRating: v.pipe(
        v.picklist([
          'cnaUnspecified',
          'cnaAp',
          'cna12',
          'cna15',
          'cna18',
          'cna18plus',
          'cnaUnrated',
        ]),
        v.description(
          "The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).",
        ),
      ),
      cncRating: v.pipe(
        v.picklist([
          'cncUnspecified',
          'cncT',
          'cnc10',
          'cnc12',
          'cnc16',
          'cnc18',
          'cncE',
          'cncInterdiction',
          'cncUnrated',
        ]),
        v.description('Rating system in France - Commission de classification cinematographique'),
      ),
      csaRating: v.pipe(
        v.picklist([
          'csaUnspecified',
          'csaT',
          'csa10',
          'csa12',
          'csa16',
          'csa18',
          'csaInterdiction',
          'csaUnrated',
        ]),
        v.description(
          "The video's rating from France's Conseil supérieur de l’audiovisuel, which rates broadcast content.",
        ),
      ),
      cscfRating: v.pipe(
        v.picklist([
          'cscfUnspecified',
          'cscfAl',
          'cscfA',
          'cscf6',
          'cscf9',
          'cscf12',
          'cscf16',
          'cscf18',
          'cscfUnrated',
        ]),
        v.description(
          "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
        ),
      ),
      czfilmRating: v.pipe(
        v.picklist([
          'czfilmUnspecified',
          'czfilmU',
          'czfilm12',
          'czfilm14',
          'czfilm18',
          'czfilmUnrated',
        ]),
        v.description("The video's rating in the Czech Republic."),
      ),
      djctqRating: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCQT - Brazil) rating.",
        ),
      ),
      djctqRatingReasons: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description('Reasons that explain why the video received its DJCQT (Brazil) rating.'),
      ),
      ecbmctRating: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism',
        ),
      ),
      eefilmRating: v.pipe(
        v.picklist([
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
        ]),
        v.description("The video's rating in Estonia."),
      ),
      egfilmRating: v.pipe(
        v.picklist(['egfilmUnspecified', 'egfilmGn', 'egfilm18', 'egfilmBn', 'egfilmUnrated']),
        v.description("The video's rating in Egypt."),
      ),
      eirinRating: v.pipe(
        v.picklist([
          'eirinUnspecified',
          'eirinG',
          'eirinPg12',
          'eirinR15plus',
          'eirinR18plus',
          'eirinUnrated',
        ]),
        v.description("The video's Eirin (映倫) rating. Eirin is the Japanese rating system."),
      ),
      fcbmRating: v.pipe(
        v.picklist([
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
        ]),
        v.description("The video's rating from Malaysia's Film Censorship Board."),
      ),
      fcoRating: v.pipe(
        v.picklist(['fcoUnspecified', 'fcoI', 'fcoIia', 'fcoIib', 'fcoIi', 'fcoIii', 'fcoUnrated']),
        v.description(
          "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
        ),
      ),
      fmocRating: v.pipe(
        v.picklist([
          'fmocUnspecified',
          'fmocU',
          'fmoc10',
          'fmoc12',
          'fmoc16',
          'fmoc18',
          'fmocE',
          'fmocUnrated',
        ]),
        v.description(
          'This property has been deprecated. Use the contentDetails.contentRating.cncRating instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      fpbRating: v.pipe(
        v.picklist([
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
        ]),
        v.description("The video's rating from South Africa's Film and Publication Board."),
      ),
      fpbRatingReasons: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description('Reasons that explain why the video received its FPB (South Africa) rating.'),
      ),
      fskRating: v.pipe(
        v.picklist(['fskUnspecified', 'fsk0', 'fsk6', 'fsk12', 'fsk16', 'fsk18', 'fskUnrated']),
        v.description(
          "The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.",
        ),
      ),
      grfilmRating: v.pipe(
        v.picklist([
          'grfilmUnspecified',
          'grfilmK',
          'grfilmE',
          'grfilmK12',
          'grfilmK13',
          'grfilmK15',
          'grfilmK17',
          'grfilmK18',
          'grfilmUnrated',
        ]),
        v.description("The video's rating in Greece."),
      ),
      icaaRating: v.pipe(
        v.picklist([
          'icaaUnspecified',
          'icaaApta',
          'icaa7',
          'icaa12',
          'icaa13',
          'icaa16',
          'icaa18',
          'icaaX',
          'icaaUnrated',
        ]),
        v.description(
          "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
        ),
      ),
      ifcoRating: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the IFCO website for more information.",
        ),
      ),
      ilfilmRating: v.pipe(
        v.picklist([
          'ilfilmUnspecified',
          'ilfilmAa',
          'ilfilm12',
          'ilfilm14',
          'ilfilm16',
          'ilfilm18',
          'ilfilmUnrated',
        ]),
        v.description("The video's rating in Israel."),
      ),
      incaaRating: v.pipe(
        v.picklist([
          'incaaUnspecified',
          'incaaAtp',
          'incaaSam13',
          'incaaSam16',
          'incaaSam18',
          'incaaC',
          'incaaUnrated',
        ]),
        v.description(
          "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
        ),
      ),
      kfcbRating: v.pipe(
        v.picklist(['kfcbUnspecified', 'kfcbG', 'kfcbPg', 'kfcb16plus', 'kfcbR', 'kfcbUnrated']),
        v.description("The video's rating from the Kenya Film Classification Board."),
      ),
      kijkwijzerRating: v.pipe(
        v.picklist([
          'kijkwijzerUnspecified',
          'kijkwijzerAl',
          'kijkwijzer6',
          'kijkwijzer9',
          'kijkwijzer12',
          'kijkwijzer16',
          'kijkwijzer18',
          'kijkwijzerUnrated',
        ]),
        v.description(
          "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
        ),
      ),
      kmrbRating: v.pipe(
        v.picklist([
          'kmrbUnspecified',
          'kmrbAll',
          'kmrb12plus',
          'kmrb15plus',
          'kmrbTeenr',
          'kmrbR',
          'kmrbUnrated',
        ]),
        v.description(
          "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
        ),
      ),
      lsfRating: v.pipe(
        v.picklist([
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
        ]),
        v.description("The video's rating from Indonesia's Lembaga Sensor Film."),
      ),
      mccaaRating: v.pipe(
        v.picklist([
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
        ]),
        v.description("The video's rating from Malta's Film Age-Classification Board."),
      ),
      mccypRating: v.pipe(
        v.picklist(['mccypUnspecified', 'mccypA', 'mccyp7', 'mccyp11', 'mccyp15', 'mccypUnrated']),
        v.description(
          "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
        ),
      ),
      mcstRating: v.pipe(
        v.picklist([
          'mcstUnspecified',
          'mcstP',
          'mcst0',
          'mcstC13',
          'mcstC16',
          'mcst16plus',
          'mcstC18',
          'mcstGPg',
          'mcstUnrated',
        ]),
        v.description("The video's rating system for Vietnam - MCST"),
      ),
      mdaRating: v.pipe(
        v.picklist([
          'mdaUnspecified',
          'mdaG',
          'mdaPg',
          'mdaPg13',
          'mdaNc16',
          'mdaM18',
          'mdaR21',
          'mdaUnrated',
        ]),
        v.description(
          "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, it's Board of Film Censors (BFC).",
        ),
      ),
      medietilsynetRating: v.pipe(
        v.picklist([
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
        ]),
        v.description("The video's rating from Medietilsynet, the Norwegian Media Authority."),
      ),
      mekuRating: v.pipe(
        v.picklist([
          'mekuUnspecified',
          'mekuS',
          'meku7',
          'meku12',
          'meku16',
          'meku18',
          'mekuUnrated',
        ]),
        v.description(
          "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
        ),
      ),
      menaMpaaRating: v.pipe(
        v.picklist([
          'menaMpaaUnspecified',
          'menaMpaaG',
          'menaMpaaPg',
          'menaMpaaPg13',
          'menaMpaaR',
          'menaMpaaUnrated',
        ]),
        v.description(
          'The rating system for MENA countries, a clone of MPAA. It is needed to prevent titles go live w/o additional QC check, since some of them can be inappropriate for the countries at all. See b/33408548 for more details.',
        ),
      ),
      mibacRating: v.pipe(
        v.picklist([
          'mibacUnspecified',
          'mibacT',
          'mibacVap',
          'mibacVm6',
          'mibacVm12',
          'mibacVm14',
          'mibacVm16',
          'mibacVm18',
          'mibacUnrated',
        ]),
        v.description(
          "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
        ),
      ),
      mocRating: v.pipe(
        v.picklist([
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
        ]),
        v.description("The video's Ministerio de Cultura (Colombia) rating."),
      ),
      moctwRating: v.pipe(
        v.picklist([
          'moctwUnspecified',
          'moctwG',
          'moctwP',
          'moctwPg',
          'moctwR',
          'moctwUnrated',
          'moctwR12',
          'moctwR15',
        ]),
        v.description("The video's rating from Taiwan's Ministry of Culture (文化部)."),
      ),
      mpaaRating: v.pipe(
        v.picklist([
          'mpaaUnspecified',
          'mpaaG',
          'mpaaPg',
          'mpaaPg13',
          'mpaaR',
          'mpaaNc17',
          'mpaaX',
          'mpaaUnrated',
        ]),
        v.description("The video's Motion Picture Association of America (MPAA) rating."),
      ),
      mpaatRating: v.pipe(
        v.picklist(['mpaatUnspecified', 'mpaatGb', 'mpaatRb']),
        v.description(
          'The rating system for trailer, DVD, and Ad in the US. See http://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html.',
        ),
      ),
      mtrcbRating: v.pipe(
        v.picklist([
          'mtrcbUnspecified',
          'mtrcbG',
          'mtrcbPg',
          'mtrcbR13',
          'mtrcbR16',
          'mtrcbR18',
          'mtrcbX',
          'mtrcbUnrated',
        ]),
        v.description(
          "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
        ),
      ),
      nbcRating: v.pipe(
        v.picklist([
          'nbcUnspecified',
          'nbcG',
          'nbcPg',
          'nbc12plus',
          'nbc15plus',
          'nbc18plus',
          'nbc18plusr',
          'nbcPu',
          'nbcUnrated',
        ]),
        v.description("The video's rating from the Maldives National Bureau of Classification."),
      ),
      nbcplRating: v.pipe(
        v.picklist([
          'nbcplUnspecified',
          'nbcplI',
          'nbcplIi',
          'nbcplIii',
          'nbcplIv',
          'nbcpl18plus',
          'nbcplUnrated',
        ]),
        v.description("The video's rating in Poland."),
      ),
      nfrcRating: v.pipe(
        v.picklist(['nfrcUnspecified', 'nfrcA', 'nfrcB', 'nfrcC', 'nfrcD', 'nfrcX', 'nfrcUnrated']),
        v.description("The video's rating from the Bulgarian National Film Center."),
      ),
      nfvcbRating: v.pipe(
        v.picklist([
          'nfvcbUnspecified',
          'nfvcbG',
          'nfvcbPg',
          'nfvcb12',
          'nfvcb12a',
          'nfvcb15',
          'nfvcb18',
          'nfvcbRe',
          'nfvcbUnrated',
        ]),
        v.description("The video's rating from Nigeria's National Film and Video Censors Board."),
      ),
      nkclvRating: v.pipe(
        v.picklist([
          'nkclvUnspecified',
          'nkclvU',
          'nkclv7plus',
          'nkclv12plus',
          'nkclv16plus',
          'nkclv18plus',
          'nkclvUnrated',
        ]),
        v.description(
          "The video's rating from the Nacionãlais Kino centrs (National Film Centre of Latvia).",
        ),
      ),
      nmcRating: v.pipe(
        v.picklist([
          'nmcUnspecified',
          'nmcG',
          'nmcPg',
          'nmcPg13',
          'nmcPg15',
          'nmc15plus',
          'nmc18plus',
          'nmc18tc',
          'nmcUnrated',
        ]),
        v.description('The National Media Council ratings system for United Arab Emirates.'),
      ),
      oflcRating: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
        ),
      ),
      pefilmRating: v.pipe(
        v.picklist([
          'pefilmUnspecified',
          'pefilmPt',
          'pefilmPg',
          'pefilm14',
          'pefilm18',
          'pefilmUnrated',
        ]),
        v.description("The video's rating in Peru."),
      ),
      rcnofRating: v.pipe(
        v.picklist([
          'rcnofUnspecified',
          'rcnofI',
          'rcnofIi',
          'rcnofIii',
          'rcnofIv',
          'rcnofV',
          'rcnofVi',
          'rcnofUnrated',
        ]),
        v.description(
          "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
        ),
      ),
      resorteviolenciaRating: v.pipe(
        v.picklist([
          'resorteviolenciaUnspecified',
          'resorteviolenciaA',
          'resorteviolenciaB',
          'resorteviolenciaC',
          'resorteviolenciaD',
          'resorteviolenciaE',
          'resorteviolenciaUnrated',
        ]),
        v.description("The video's rating in Venezuela."),
      ),
      rtcRating: v.pipe(
        v.picklist([
          'rtcUnspecified',
          'rtcAa',
          'rtcA',
          'rtcB',
          'rtcB15',
          'rtcC',
          'rtcD',
          'rtcUnrated',
        ]),
        v.description(
          "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
        ),
      ),
      rteRating: v.pipe(
        v.picklist(['rteUnspecified', 'rteGa', 'rteCh', 'rtePs', 'rteMa', 'rteUnrated']),
        v.description("The video's rating from Ireland's Raidió Teilifís Éireann."),
      ),
      russiaRating: v.pipe(
        v.picklist([
          'russiaUnspecified',
          'russia0',
          'russia6',
          'russia12',
          'russia16',
          'russia18',
          'russiaUnrated',
        ]),
        v.description(
          "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
        ),
      ),
      skfilmRating: v.pipe(
        v.picklist([
          'skfilmUnspecified',
          'skfilmG',
          'skfilmP2',
          'skfilmP5',
          'skfilmP8',
          'skfilmUnrated',
        ]),
        v.description("The video's rating in Slovakia."),
      ),
      smaisRating: v.pipe(
        v.picklist([
          'smaisUnspecified',
          'smaisL',
          'smais7',
          'smais12',
          'smais14',
          'smais16',
          'smais18',
          'smaisUnrated',
        ]),
        v.description("The video's rating in Iceland."),
      ),
      smsaRating: v.pipe(
        v.picklist(['smsaUnspecified', 'smsaA', 'smsa7', 'smsa11', 'smsa15', 'smsaUnrated']),
        v.description(
          "The video's rating from Statens medieråd (Sweden's National Media Council).",
        ),
      ),
      tvpgRating: v.pipe(
        v.picklist([
          'tvpgUnspecified',
          'tvpgY',
          'tvpgY7',
          'tvpgY7Fv',
          'tvpgG',
          'tvpgPg',
          'pg14',
          'tvpgMa',
          'tvpgUnrated',
        ]),
        v.description("The video's TV Parental Guidelines (TVPG) rating."),
      ),
      ytRating: v.pipe(
        v.picklist(['ytUnspecified', 'ytAgeRestricted']),
        v.description('A rating that YouTube uses to identify age-restricted content.'),
      ),
    }),
  ),
  v.description(
    'Ratings schemes. The country-specific ratings are mostly for movies and shows. LINT.IfChange',
  ),
)

export type ContentRating = v.InferOutput<typeof ContentRatingSchema>

export const CuepointSchema = v.pipe(
  v.partial(
    v.object({
      cueType: v.picklist(['cueTypeUnspecified', 'cueTypeAd']),
      durationSecs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The duration of this cuepoint.'),
      ),
      etag: v.string(),
      id: v.pipe(v.string(), v.description('The identifier for cuepoint resource.')),
      insertionOffsetTimeMs: v.pipe(
        v.string(),
        v.description(
          'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
        ),
      ),
      walltimeMs: v.pipe(
        v.string(),
        v.description(
          'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
        ),
      ),
    }),
  ),
  v.description(
    'Note that there may be a 5-second end-point resolution issue. For instance, if a cuepoint comes in for 22:03:27, we may stuff the cuepoint into 22:03:25 or 22:03:30, depending. This is an artifact of HLS.',
  ),
)

export type Cuepoint = v.InferOutput<typeof CuepointSchema>

export const CuepointScheduleSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'This field is semantically required. If it is set false or not set, other fields in this message will be ignored.',
        ),
      ),
      pauseAdsUntil: v.pipe(
        v.string(),
        v.description(
          'If set, automatic cuepoint insertion is paused until this timestamp ("No Ad Zone"). The value is specified in ISO 8601 format.',
        ),
      ),
      repeatIntervalSecs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Interval frequency in seconds that api uses to insert cuepoints automatically.',
        ),
      ),
      scheduleStrategy: v.pipe(
        v.picklist(['scheduleStrategyUnspecified', 'concurrent', 'nonConcurrent']),
        v.description('The strategy to use when scheduling cuepoints.'),
      ),
    }),
  ),
  v.description('Schedule to insert cuepoints into a broadcast by ads automator.'),
)

export type CuepointSchedule = v.InferOutput<typeof CuepointScheduleSchema>

export const GeoPointSchema = v.pipe(
  v.partial(
    v.object({
      altitude: v.pipe(
        v.number(),
        v.description('Altitude above the reference ellipsoid, in meters.'),
      ),
      latitude: v.pipe(v.number(), v.description('Latitude in degrees.')),
      longitude: v.pipe(v.number(), v.description('Longitude in degrees.')),
    }),
  ),
  v.description('Geographical coordinates of a point, in WGS84.'),
)

export type GeoPoint = v.InferOutput<typeof GeoPointSchema>

export const I18nLanguageSnippetSchema = v.pipe(
  v.partial(
    v.object({
      hl: v.pipe(
        v.string(),
        v.description('A short BCP-47 code that uniquely identifies a language.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The human-readable name of the language in the language itself.'),
      ),
    }),
  ),
  v.description(
    'Basic details about an i18n language, such as language code and human-readable name.',
  ),
)

export type I18nLanguageSnippet = v.InferOutput<typeof I18nLanguageSnippetSchema>

export const I18nLanguageSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the i18n language.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#i18nLanguage'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguage".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        I18nLanguageSnippetSchema,
        v.description(
          'The snippet object contains basic details about the i18n language, such as language code and human-readable name.',
        ),
      ),
    ),
  }),
  v.description(
    'An *i18nLanguage* resource identifies a UI language currently supported by YouTube.',
  ),
)

export type I18nLanguage = v.InferOutput<typeof I18nLanguageSchema>

export const I18nLanguageListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(I18nLanguageSchema),
      v.description(
        'A list of supported i18n languages. In this map, the i18n language ID is the map key, and its value is the corresponding i18nLanguage resource.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#i18nLanguageListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguageListResponse".',
    ),
  ),
  visitorId: v.optional(v.pipe(v.string(), v.description('The visitorId identifies the visitor.'))),
})

export type I18nLanguageListResponse = v.InferOutput<typeof I18nLanguageListResponseSchema>

export const I18nRegionSnippetSchema = v.pipe(
  v.partial(
    v.object({
      gl: v.pipe(v.string(), v.description('The region code as a 2-letter ISO country code.')),
      name: v.pipe(v.string(), v.description('The human-readable name of the region.')),
    }),
  ),
  v.description('Basic details about an i18n region, such as region code and human-readable name.'),
)

export type I18nRegionSnippet = v.InferOutput<typeof I18nRegionSnippetSchema>

export const I18nRegionSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the i18n region.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#i18nRegion'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegion".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        I18nRegionSnippetSchema,
        v.description(
          'The snippet object contains basic details about the i18n region, such as region code and human-readable name.',
        ),
      ),
    ),
  }),
  v.description('A *i18nRegion* resource identifies a region where YouTube is available.'),
)

export type I18nRegion = v.InferOutput<typeof I18nRegionSchema>

export const I18nRegionListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(I18nRegionSchema),
      v.description(
        'A list of regions where YouTube is available. In this map, the i18n region ID is the map key, and its value is the corresponding i18nRegion resource.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#i18nRegionListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegionListResponse".',
    ),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type I18nRegionListResponse = v.InferOutput<typeof I18nRegionListResponseSchema>

export const InvideoPositionSchema = v.pipe(
  v.partial(
    v.object({
      cornerPosition: v.pipe(
        v.picklist(['topLeft', 'topRight', 'bottomLeft', 'bottomRight']),
        v.description('Describes in which corner of the video the visual widget will appear.'),
      ),
      type: v.pipe(v.literal('corner'), v.description('Defines the position type.')),
    }),
  ),
  v.description(
    'Describes the spatial position of a visual widget inside a video. It is a union of various position types, out of which only will be set one.',
  ),
)

export type InvideoPosition = v.InferOutput<typeof InvideoPositionSchema>

export const InvideoTimingSchema = v.pipe(
  v.partial(
    v.object({
      durationMs: v.pipe(
        v.string(),
        v.description(
          'Defines the duration in milliseconds for which the promotion should be displayed. If missing, the client should use the default.',
        ),
      ),
      offsetMs: v.pipe(
        v.string(),
        v.description(
          'Defines the time at which the promotion will appear. Depending on the value of type the value of the offsetMs field will represent a time offset from the start or from the end of the video, expressed in milliseconds.',
        ),
      ),
      type: v.pipe(
        v.picklist(['offsetFromStart', 'offsetFromEnd']),
        v.description(
          'Describes a timing type. If the value is offsetFromStart, then the offsetMs field represents an offset from the start of the video. If the value is offsetFromEnd, then the offsetMs field represents an offset from the end of the video.',
        ),
      ),
    }),
  ),
  v.description('Describes a temporal position of a visual widget inside a video.'),
)

export type InvideoTiming = v.InferOutput<typeof InvideoTimingSchema>

export const InvideoBrandingSchema = v.pipe(
  v.partial(
    v.object({
      imageBytes: v.pipe(
        v.string(),
        v.description('The bytes the uploaded image. Only used in api to youtube communication.'),
      ),
      imageUrl: v.pipe(
        v.string(),
        v.description('The url of the uploaded image. Only used in apiary to api communication.'),
      ),
      position: v.pipe(
        InvideoPositionSchema,
        v.description(
          'The spatial position within the video where the branding watermark will be displayed.',
        ),
      ),
      targetChannelId: v.pipe(
        v.string(),
        v.description(
          'The channel to which this branding links. If not present it defaults to the current channel.',
        ),
      ),
      timing: v.pipe(
        InvideoTimingSchema,
        v.description('The temporal position within the video where watermark will be displayed.'),
      ),
    }),
  ),
  v.description('LINT.IfChange Describes an invideo branding.'),
)

export type InvideoBranding = v.InferOutput<typeof InvideoBrandingSchema>

export const LevelDetailsSchema = v.partial(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description('The name that should be used when referring to this level.'),
    ),
  }),
)

export type LevelDetails = v.InferOutput<typeof LevelDetailsSchema>

export const MonitorStreamInfoSchema = v.pipe(
  v.partial(
    v.object({
      broadcastStreamDelayMs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'If you have set the enableMonitorStream property to true, then this property determines the length of the live broadcast delay.',
        ),
      ),
      embedHtml: v.pipe(
        v.string(),
        v.description('HTML code that embeds a player that plays the monitor stream.'),
      ),
      enableMonitorStream: v.pipe(
        v.boolean(),
        v.description(
          "This value determines whether the monitor stream is enabled for the broadcast. If the monitor stream is enabled, then YouTube will broadcast the event content on a special stream intended only for the broadcaster's consumption. The broadcaster can use the stream to review the event content and also to identify the optimal times to insert cuepoints. You need to set this value to true if you intend to have a broadcast delay for your event. *Note:* This property cannot be updated once the broadcast is in the testing or live state.",
        ),
      ),
    }),
  ),
  v.description('Settings and Info of the monitor stream'),
)

export type MonitorStreamInfo = v.InferOutput<typeof MonitorStreamInfoSchema>

export const LiveBroadcastContentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      boundStreamId: v.pipe(
        v.string(),
        v.description('This value uniquely identifies the live stream bound to the broadcast.'),
      ),
      boundStreamLastUpdateTimeMs: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time that the live stream referenced by boundStreamId was last updated.',
        ),
      ),
      closedCaptionsType: v.picklist([
        'closedCaptionsTypeUnspecified',
        'closedCaptionsDisabled',
        'closedCaptionsHttpPost',
        'closedCaptionsEmbedded',
      ]),
      enableAutoStart: v.pipe(
        v.boolean(),
        v.description(
          'This setting indicates whether auto start is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
        ),
      ),
      enableAutoStop: v.pipe(
        v.boolean(),
        v.description(
          'This setting indicates whether auto stop is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
        ),
      ),
      enableClosedCaptions: v.pipe(
        v.boolean(),
        v.description(
          'This setting indicates whether HTTP POST closed captioning is enabled for this broadcast. The ingestion URL of the closed captions is returned through the liveStreams API. This is mutually exclusive with using the closed_captions_type property, and is equivalent to setting closed_captions_type to CLOSED_CAPTIONS_HTTP_POST.',
        ),
        v.metadata({ deprecated: true }),
      ),
      enableContentEncryption: v.pipe(
        v.boolean(),
        v.description(
          'This setting indicates whether YouTube should enable content encryption for the broadcast.',
        ),
      ),
      enableDvr: v.pipe(
        v.boolean(),
        v.description(
          "This setting determines whether viewers can access DVR controls while watching the video. DVR controls enable the viewer to control the video playback experience by pausing, rewinding, or fast forwarding content. The default value for this property is true. *Important:* You must set the value to true and also set the enableArchive property's value to true if you want to make playback available immediately after the broadcast ends.",
        ),
      ),
      enableEmbed: v.pipe(
        v.boolean(),
        v.description(
          'This setting indicates whether the broadcast video can be played in an embedded player. If you choose to archive the video (using the enableArchive property), this setting will also apply to the archived video.',
        ),
      ),
      enableLowLatency: v.pipe(
        v.boolean(),
        v.description('Indicates whether this broadcast has low latency enabled.'),
        v.metadata({ deprecated: true }),
      ),
      latencyPreference: v.pipe(
        v.picklist(['latencyPreferenceUnspecified', 'normal', 'low', 'ultraLow']),
        v.description(
          'If both this and enable_low_latency are set, they must match. LATENCY_NORMAL should match enable_low_latency=false LATENCY_LOW should match enable_low_latency=true LATENCY_ULTRA_LOW should have enable_low_latency omitted.',
        ),
      ),
      mesh: v.pipe(
        v.string(),
        v.description(
          'The mesh for projecting the video if projection is mesh. The mesh value must be a UTF-8 string containing the base-64 encoding of 3D mesh data that follows the Spherical Video V2 RFC specification for an mshp box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.',
        ),
      ),
      monitorStream: v.pipe(
        MonitorStreamInfoSchema,
        v.description(
          'The monitorStream object contains information about the monitor stream, which the broadcaster can use to review the event content before the broadcast stream is shown publicly.',
        ),
      ),
      projection: v.pipe(
        v.picklist(['projectionUnspecified', 'rectangular', '360', 'mesh']),
        v.description('The projection format of this broadcast. This defaults to rectangular.'),
      ),
      recordFromStart: v.pipe(
        v.boolean(),
        v.description(
          "Automatically start recording after the event goes live. The default value for this property is true. *Important:* You must also set the enableDvr property's value to true if you want the playback to be available immediately after the broadcast ends. If you set this property's value to true but do not also set the enableDvr property to true, there may be a delay of around one day before the archived video will be available for playback.",
        ),
      ),
      startWithSlate: v.pipe(
        v.boolean(),
        v.description(
          "This setting indicates whether the broadcast should automatically begin with an in-stream slate when you update the broadcast's status to live. After updating the status, you then need to send a liveCuepoints.insert request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
        ),
      ),
      stereoLayout: v.pipe(
        v.picklist(['stereoLayoutUnspecified', 'mono', 'leftRight', 'topBottom']),
        v.description('The 3D stereo layout of this broadcast. This defaults to mono.'),
      ),
    }),
  ),
  v.description('Detailed settings of a broadcast.'),
)

export type LiveBroadcastContentDetails = v.InferOutput<typeof LiveBroadcastContentDetailsSchema>

export const LiveBroadcastMonetizationDetailsSchema = v.pipe(
  v.partial(v.object({ cuepointSchedule: CuepointScheduleSchema })),
  v.description('Monetization settings of a broadcast.'),
)

export type LiveBroadcastMonetizationDetails = v.InferOutput<
  typeof LiveBroadcastMonetizationDetailsSchema
>

export const LiveBroadcastSnippetSchema = v.pipe(
  v.partial(
    v.object({
      actualEndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
        ),
      ),
      actualStartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
        ),
      ),
      channelId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The broadcast's description. As with the title, you can set this field by modifying the broadcast resource or by setting the description field of the corresponding video resource.",
        ),
      ),
      isDefaultBroadcast: v.pipe(
        v.boolean(),
        v.description('Indicates whether this broadcast is the default broadcast. Internal only.'),
      ),
      liveChatId: v.pipe(v.string(), v.description('The id of the live chat for this broadcast.')),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
        ),
      ),
      scheduledEndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the broadcast is scheduled to end.'),
      ),
      scheduledStartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the broadcast is scheduled to start.'),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the broadcast. For each nested object in this object, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          "The broadcast's title. Note that the broadcast represents exactly one YouTube video. You can set this field by modifying the broadcast resource or by setting the title field of the corresponding video resource.",
        ),
      ),
    }),
  ),
  v.description('Basic broadcast information.'),
)

export type LiveBroadcastSnippet = v.InferOutput<typeof LiveBroadcastSnippetSchema>

export const LiveBroadcastStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      concurrentViewers: v.pipe(
        v.string(),
        v.description(
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
        ),
      ),
    }),
  ),
  v.description(
    'Statistics about the live broadcast. These represent a snapshot of the values at the time of the request. Statistics are only returned for live broadcasts.',
  ),
)

export type LiveBroadcastStatistics = v.InferOutput<typeof LiveBroadcastStatisticsSchema>

export const LiveBroadcastStatusSchema = v.pipe(
  v.partial(
    v.object({
      lifeCycleStatus: v.pipe(
        v.picklist([
          'lifeCycleStatusUnspecified',
          'created',
          'ready',
          'testing',
          'live',
          'complete',
          'revoked',
          'testStarting',
          'liveStarting',
        ]),
        v.description(
          "The broadcast's status. The status can be updated using the API's liveBroadcasts.transition method.",
        ),
      ),
      liveBroadcastPriority: v.pipe(
        v.picklist(['liveBroadcastPriorityUnspecified', 'low', 'normal', 'high']),
        v.description('Priority of the live broadcast event (internal state).'),
      ),
      madeForKids: v.pipe(
        v.boolean(),
        v.description(
          'Whether the broadcast is made for kids or not, decided by YouTube instead of the creator. This field is read only.',
        ),
      ),
      privacyStatus: v.pipe(
        v.picklist(['public', 'unlisted', 'private']),
        v.description(
          "The broadcast's privacy status. Note that the broadcast represents exactly one YouTube video, so the privacy settings are identical to those supported for videos. In addition, you can set this field by modifying the broadcast resource or by setting the privacyStatus field of the corresponding video resource.",
        ),
      ),
      recordingStatus: v.pipe(
        v.picklist([
          'liveBroadcastRecordingStatusUnspecified',
          'notRecording',
          'recording',
          'recorded',
        ]),
        v.description("The broadcast's recording status."),
      ),
      selfDeclaredMadeForKids: v.pipe(
        v.boolean(),
        v.description(
          'This field will be set to True if the creator declares the broadcast to be kids only: go/live-cw-work.',
        ),
      ),
    }),
  ),
  v.description('Live broadcast state.'),
)

export type LiveBroadcastStatus = v.InferOutput<typeof LiveBroadcastStatusSchema>

export const LiveBroadcastSchema = v.pipe(
  v.object({
    contentDetails: v.optional(
      v.pipe(
        LiveBroadcastContentDetailsSchema,
        v.description(
          "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube assigns to uniquely identify the broadcast.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#liveBroadcast'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
      ),
    ),
    monetizationDetails: v.optional(
      v.pipe(
        LiveBroadcastMonetizationDetailsSchema,
        v.description(
          "The monetizationDetails object contains information about the event's monetization details.",
        ),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        LiveBroadcastSnippetSchema,
        v.description(
          'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
        ),
      ),
    ),
    statistics: v.optional(
      v.pipe(
        LiveBroadcastStatisticsSchema,
        v.description(
          "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        LiveBroadcastStatusSchema,
        v.description("The status object contains information about the event's status."),
      ),
    ),
  }),
  v.description(
    'A *liveBroadcast* resource represents an event that will be streamed, via live video, on YouTube.',
  ),
)

export type LiveBroadcast = v.InferOutput<typeof LiveBroadcastSchema>

export const LiveBroadcastListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(LiveBroadcastSchema),
      v.description('A list of broadcasts that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#liveBroadcastListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcastListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type LiveBroadcastListResponse = v.InferOutput<typeof LiveBroadcastListResponseSchema>

export const LiveChatBanSnippetSchema = v.partial(
  v.object({
    banDurationSeconds: v.pipe(
      v.string(),
      v.description('The duration of a ban, only filled if the ban has type TEMPORARY.'),
    ),
    bannedUserDetails: ChannelProfileDetailsSchema,
    liveChatId: v.pipe(v.string(), v.description('The chat this ban is pertinent to.')),
    type: v.pipe(
      v.picklist(['liveChatBanTypeUnspecified', 'permanent', 'temporary']),
      v.description('The type of ban.'),
    ),
  }),
)

export type LiveChatBanSnippet = v.InferOutput<typeof LiveChatBanSnippetSchema>

export const LiveChatBanSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube assigns to uniquely identify the ban.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#liveChatBan'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        LiveChatBanSnippetSchema,
        v.description('The `snippet` object contains basic details about the ban.'),
      ),
    ),
  }),
  v.description('A `__liveChatBan__` resource represents a ban for a YouTube live chat.'),
)

export type LiveChatBan = v.InferOutput<typeof LiveChatBanSchema>

export const LiveChatFanFundingEventDetailsSchema = v.partial(
  v.object({
    amountDisplayString: v.pipe(
      v.string(),
      v.description('A rendered string that displays the fund amount and currency to the user.'),
    ),
    amountMicros: v.pipe(v.string(), v.description('The amount of the fund.')),
    currency: v.pipe(v.string(), v.description('The currency in which the fund was made.')),
    userComment: v.pipe(
      v.string(),
      v.description('The comment added by the user to this fan funding event.'),
    ),
  }),
)

export type LiveChatFanFundingEventDetails = v.InferOutput<
  typeof LiveChatFanFundingEventDetailsSchema
>

export const LiveChatGiftMembershipReceivedDetailsSchema = v.partial(
  v.object({
    associatedMembershipGiftingMessageId: v.pipe(
      v.string(),
      v.description(
        "The ID of the membership gifting message that is related to this gift membership. This ID will always refer to a message whose type is 'membershipGiftingEvent'.",
      ),
    ),
    gifterChannelId: v.pipe(
      v.string(),
      v.description(
        'The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.',
      ),
    ),
    memberLevelName: v.pipe(
      v.string(),
      v.description(
        "The name of the Level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      ),
    ),
  }),
)

export type LiveChatGiftMembershipReceivedDetails = v.InferOutput<
  typeof LiveChatGiftMembershipReceivedDetailsSchema
>

export const LiveChatMemberMilestoneChatDetailsSchema = v.partial(
  v.object({
    memberLevelName: v.pipe(
      v.string(),
      v.description(
        "The name of the Level at which the viever is a member. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      ),
    ),
    memberMonth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'The total amount of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months as is being displayed to YouTube users.',
      ),
    ),
    userComment: v.pipe(
      v.string(),
      v.description(
        'The comment added by the member to this Member Milestone Chat. This field is empty for messages without a comment from the member.',
      ),
    ),
  }),
)

export type LiveChatMemberMilestoneChatDetails = v.InferOutput<
  typeof LiveChatMemberMilestoneChatDetailsSchema
>

export const LiveChatMembershipGiftingDetailsSchema = v.partial(
  v.object({
    giftMembershipsCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of gift memberships purchased by the user.'),
    ),
    giftMembershipsLevelName: v.pipe(
      v.string(),
      v.description(
        "The name of the level of the gift memberships purchased by the user. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      ),
    ),
  }),
)

export type LiveChatMembershipGiftingDetails = v.InferOutput<
  typeof LiveChatMembershipGiftingDetailsSchema
>

export const LiveChatMessageAuthorDetailsSchema = v.partial(
  v.object({
    channelId: v.pipe(v.string(), v.description('The YouTube channel ID.')),
    channelUrl: v.pipe(v.string(), v.description("The channel's URL.")),
    displayName: v.pipe(v.string(), v.description("The channel's display name.")),
    isChatModerator: v.pipe(
      v.boolean(),
      v.description('Whether the author is a moderator of the live chat.'),
    ),
    isChatOwner: v.pipe(
      v.boolean(),
      v.description('Whether the author is the owner of the live chat.'),
    ),
    isChatSponsor: v.pipe(
      v.boolean(),
      v.description('Whether the author is a sponsor of the live chat.'),
    ),
    isVerified: v.pipe(
      v.boolean(),
      v.description("Whether the author's identity has been verified by YouTube."),
    ),
    profileImageUrl: v.pipe(v.string(), v.description("The channels's avatar URL.")),
  }),
)

export type LiveChatMessageAuthorDetails = v.InferOutput<typeof LiveChatMessageAuthorDetailsSchema>

export const LiveChatMessageDeletedDetailsSchema = v.partial(
  v.object({ deletedMessageId: v.string() }),
)

export type LiveChatMessageDeletedDetails = v.InferOutput<
  typeof LiveChatMessageDeletedDetailsSchema
>

export const LiveChatMessageRetractedDetailsSchema = v.partial(
  v.object({ retractedMessageId: v.string() }),
)

export type LiveChatMessageRetractedDetails = v.InferOutput<
  typeof LiveChatMessageRetractedDetailsSchema
>

export const LiveChatNewSponsorDetailsSchema = v.partial(
  v.object({
    isUpgrade: v.pipe(
      v.boolean(),
      v.description(
        'If the viewer just had upgraded from a lower level. For viewers that were not members at the time of purchase, this field is false.',
      ),
    ),
    memberLevelName: v.pipe(
      v.string(),
      v.description(
        "The name of the Level that the viewer just had joined. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
      ),
    ),
  }),
)

export type LiveChatNewSponsorDetails = v.InferOutput<typeof LiveChatNewSponsorDetailsSchema>

export const LiveChatPollDetailsPollMetadataPollOptionSchema = v.partial(
  v.object({ optionText: v.string(), tally: v.string() }),
)

export type LiveChatPollDetailsPollMetadataPollOption = v.InferOutput<
  typeof LiveChatPollDetailsPollMetadataPollOptionSchema
>

export const LiveChatPollDetailsPollMetadataSchema = v.partial(
  v.object({
    options: v.pipe(
      v.array(LiveChatPollDetailsPollMetadataPollOptionSchema),
      v.description('The options will be returned in the order that is displayed in 1P'),
    ),
    questionText: v.string(),
  }),
)

export type LiveChatPollDetailsPollMetadata = v.InferOutput<
  typeof LiveChatPollDetailsPollMetadataSchema
>

export const LiveChatPollDetailsSchema = v.partial(
  v.object({
    metadata: LiveChatPollDetailsPollMetadataSchema,
    status: v.picklist(['unknown', 'active', 'closed']),
  }),
)

export type LiveChatPollDetails = v.InferOutput<typeof LiveChatPollDetailsSchema>

export const LiveChatSuperChatDetailsSchema = v.partial(
  v.object({
    amountDisplayString: v.pipe(
      v.string(),
      v.description('A rendered string that displays the fund amount and currency to the user.'),
    ),
    amountMicros: v.pipe(
      v.string(),
      v.description('The amount purchased by the user, in micros (1,750,000 micros = 1.75).'),
    ),
    currency: v.pipe(v.string(), v.description('The currency in which the purchase was made.')),
    tier: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
      ),
    ),
    userComment: v.pipe(
      v.string(),
      v.description('The comment added by the user to this Super Chat event.'),
    ),
  }),
)

export type LiveChatSuperChatDetails = v.InferOutput<typeof LiveChatSuperChatDetailsSchema>

export const SuperStickerMetadataSchema = v.partial(
  v.object({
    altText: v.pipe(
      v.string(),
      v.description(
        'Internationalized alt text that describes the sticker image and any animation associated with it.',
      ),
    ),
    altTextLanguage: v.pipe(
      v.string(),
      v.description('Specifies the localization language in which the alt text is returned.'),
    ),
    stickerId: v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the Super Sticker. This is a shorter form of the alt_text that includes pack name and a recognizable characteristic of the sticker.',
      ),
    ),
  }),
)

export type SuperStickerMetadata = v.InferOutput<typeof SuperStickerMetadataSchema>

export const LiveChatSuperStickerDetailsSchema = v.partial(
  v.object({
    amountDisplayString: v.pipe(
      v.string(),
      v.description('A rendered string that displays the fund amount and currency to the user.'),
    ),
    amountMicros: v.pipe(
      v.string(),
      v.description('The amount purchased by the user, in micros (1,750,000 micros = 1.75).'),
    ),
    currency: v.pipe(v.string(), v.description('The currency in which the purchase was made.')),
    superStickerMetadata: v.pipe(
      SuperStickerMetadataSchema,
      v.description('Information about the Super Sticker.'),
    ),
    tier: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
      ),
    ),
  }),
)

export type LiveChatSuperStickerDetails = v.InferOutput<typeof LiveChatSuperStickerDetailsSchema>

export const LiveChatTextMessageDetailsSchema = v.partial(
  v.object({ messageText: v.pipe(v.string(), v.description("The user's message.")) }),
)

export type LiveChatTextMessageDetails = v.InferOutput<typeof LiveChatTextMessageDetailsSchema>

export const LiveChatUserBannedMessageDetailsSchema = v.partial(
  v.object({
    banDurationSeconds: v.pipe(
      v.string(),
      v.description(
        'The duration of the ban. This property is only present if the banType is temporary.',
      ),
    ),
    banType: v.pipe(v.picklist(['permanent', 'temporary']), v.description('The type of ban.')),
    bannedUserDetails: v.pipe(
      ChannelProfileDetailsSchema,
      v.description('The details of the user that was banned.'),
    ),
  }),
)

export type LiveChatUserBannedMessageDetails = v.InferOutput<
  typeof LiveChatUserBannedMessageDetailsSchema
>

export const LiveChatMessageSnippetSchema = v.pipe(
  v.partial(
    v.object({
      authorChannelId: v.pipe(
        v.string(),
        v.description(
          'The ID of the user that authored this message, this field is not always filled. textMessageEvent - the user that wrote the message fanFundingEvent - the user that funded the broadcast newSponsorEvent - the user that just became a sponsor memberMilestoneChatEvent - the member that sent the message membershipGiftingEvent - the user that made the purchase giftMembershipReceivedEvent - the user that received the gift membership messageDeletedEvent - the moderator that took the action messageRetractedEvent - the author that retracted their message userBannedEvent - the moderator that took the action superChatEvent - the user that made the purchase superStickerEvent - the user that made the purchase pollEvent - the user that created the poll',
        ),
      ),
      displayMessage: v.pipe(
        v.string(),
        v.description(
          'Contains a string that can be displayed to the user. If this field is not present the message is silent, at the moment only messages of type TOMBSTONE and CHAT_ENDED_EVENT are silent.',
        ),
      ),
      fanFundingEventDetails: v.pipe(
        LiveChatFanFundingEventDetailsSchema,
        v.description(
          "Details about the funding event, this is only set if the type is 'fanFundingEvent'.",
        ),
        v.metadata({ deprecated: true }),
      ),
      giftMembershipReceivedDetails: v.pipe(
        LiveChatGiftMembershipReceivedDetailsSchema,
        v.description(
          "Details about the Gift Membership Received event, this is only set if the type is 'giftMembershipReceivedEvent'.",
        ),
      ),
      hasDisplayContent: v.pipe(
        v.boolean(),
        v.description('Whether the message has display content that should be displayed to users.'),
      ),
      liveChatId: v.string(),
      memberMilestoneChatDetails: v.pipe(
        LiveChatMemberMilestoneChatDetailsSchema,
        v.description(
          "Details about the Member Milestone Chat event, this is only set if the type is 'memberMilestoneChatEvent'.",
        ),
      ),
      membershipGiftingDetails: v.pipe(
        LiveChatMembershipGiftingDetailsSchema,
        v.description(
          "Details about the Membership Gifting event, this is only set if the type is 'membershipGiftingEvent'.",
        ),
      ),
      messageDeletedDetails: LiveChatMessageDeletedDetailsSchema,
      messageRetractedDetails: LiveChatMessageRetractedDetailsSchema,
      newSponsorDetails: v.pipe(
        LiveChatNewSponsorDetailsSchema,
        v.description(
          'Details about the New Member Announcement event, this is only set if the type is \'newSponsorEvent\'. Please note that "member" is the new term for "sponsor".',
        ),
      ),
      pollDetails: v.pipe(
        LiveChatPollDetailsSchema,
        v.description("Details about the poll event, this is only set if the type is 'pollEvent'."),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the message was orignally published.'),
      ),
      superChatDetails: v.pipe(
        LiveChatSuperChatDetailsSchema,
        v.description(
          "Details about the Super Chat event, this is only set if the type is 'superChatEvent'.",
        ),
      ),
      superStickerDetails: v.pipe(
        LiveChatSuperStickerDetailsSchema,
        v.description(
          "Details about the Super Sticker event, this is only set if the type is 'superStickerEvent'.",
        ),
      ),
      textMessageDetails: v.pipe(
        LiveChatTextMessageDetailsSchema,
        v.description(
          "Details about the text message, this is only set if the type is 'textMessageEvent'.",
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of message, this will always be present, it determines the contents of the message as well as which fields will be present.',
        ),
      ),
      userBannedDetails: LiveChatUserBannedMessageDetailsSchema,
    }),
  ),
  v.description('Next ID: 34'),
)

export type LiveChatMessageSnippet = v.InferOutput<typeof LiveChatMessageSnippetSchema>

export const LiveChatMessageSchema = v.pipe(
  v.object({
    authorDetails: v.optional(
      v.pipe(
        LiveChatMessageAuthorDetailsSchema,
        v.description(
          'The authorDetails object contains basic details about the user that posted this message.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube assigns to uniquely identify the message.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#liveChatMessage'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        LiveChatMessageSnippetSchema,
        v.description('The snippet object contains basic details about the message.'),
      ),
    ),
  }),
  v.description('A *liveChatMessage* resource represents a chat message in a YouTube Live Chat.'),
)

export type LiveChatMessage = v.InferOutput<typeof LiveChatMessageSchema>

export const LiveChatMessageListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(v.array(LiveChatMessageSchema)),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#liveChatMessageListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessageListResponse".',
    ),
  ),
  nextPageToken: v.optional(v.string()),
  offlineAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the underlying stream went offline.'),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  pollingIntervalMillis: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The amount of time the client should wait before polling again.'),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type LiveChatMessageListResponse = v.InferOutput<typeof LiveChatMessageListResponseSchema>

export const LiveChatModeratorSnippetSchema = v.partial(
  v.object({
    liveChatId: v.pipe(
      v.string(),
      v.description('The ID of the live chat this moderator can act on.'),
    ),
    moderatorDetails: v.pipe(
      ChannelProfileDetailsSchema,
      v.description('Details about the moderator.'),
    ),
  }),
)

export type LiveChatModeratorSnippet = v.InferOutput<typeof LiveChatModeratorSnippetSchema>

export const LiveChatModeratorSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube assigns to uniquely identify the moderator.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#liveChatModerator'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        LiveChatModeratorSnippetSchema,
        v.description('The snippet object contains basic details about the moderator.'),
      ),
    ),
  }),
  v.description(
    'A *liveChatModerator* resource represents a moderator for a YouTube live chat. A chat moderator has the ability to ban/unban users from a chat, remove message, etc.',
  ),
)

export type LiveChatModerator = v.InferOutput<typeof LiveChatModeratorSchema>

export const LiveChatModeratorListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(LiveChatModeratorSchema),
      v.description('A list of moderators that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#liveChatModeratorListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModeratorListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type LiveChatModeratorListResponse = v.InferOutput<
  typeof LiveChatModeratorListResponseSchema
>

export const LiveStreamContentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      closedCaptionsIngestionUrl: v.pipe(
        v.string(),
        v.description('The ingestion URL where the closed captions of this stream are sent.'),
      ),
      isReusable: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. If you set this value to false, then the stream will not be reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: - A non-reusable stream can only be bound to one broadcast. - A non-reusable stream might be deleted by an automated process after the broadcast ends. - The liveStreams.list method does not list non-reusable streams if you call the method and set the mine parameter to true. The only way to use that method to retrieve the resource for a non-reusable stream is to use the id parameter to identify the stream. ',
        ),
      ),
    }),
  ),
  v.description('Detailed settings of a stream.'),
)

export type LiveStreamContentDetails = v.InferOutput<typeof LiveStreamContentDetailsSchema>

export const LiveStreamSnippetSchema = v.partial(
  v.object({
    channelId: v.pipe(
      v.string(),
      v.description(
        'The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description("The stream's description. The value cannot be longer than 10000 characters."),
    ),
    isDefaultStream: v.boolean(),
    publishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that the stream was created.'),
    ),
    title: v.pipe(
      v.string(),
      v.description("The stream's title. The value must be between 1 and 128 characters long."),
    ),
  }),
)

export type LiveStreamSnippet = v.InferOutput<typeof LiveStreamSnippetSchema>

export const LiveStreamConfigurationIssueSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The long-form description of the issue and how to resolve it.'),
    ),
    reason: v.pipe(v.string(), v.description('The short-form reason for this issue.')),
    severity: v.pipe(
      v.picklist(['info', 'warning', 'error']),
      v.description('How severe this issue is to the stream.'),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The kind of error happening.'),
    ),
  }),
)

export type LiveStreamConfigurationIssue = v.InferOutput<typeof LiveStreamConfigurationIssueSchema>

export const LiveStreamHealthStatusSchema = v.partial(
  v.object({
    configurationIssues: v.pipe(
      v.array(LiveStreamConfigurationIssueSchema),
      v.description('The configurations issues on this stream'),
    ),
    lastUpdateTimeSeconds: v.pipe(
      v.string(),
      v.description('The last time this status was updated (in seconds)'),
    ),
    status: v.pipe(
      v.picklist(['good', 'ok', 'bad', 'noData', 'revoked']),
      v.description('The status code of this stream'),
    ),
  }),
)

export type LiveStreamHealthStatus = v.InferOutput<typeof LiveStreamHealthStatusSchema>

export const LiveStreamStatusSchema = v.pipe(
  v.partial(
    v.object({
      healthStatus: v.pipe(
        LiveStreamHealthStatusSchema,
        v.description('The health status of the stream.'),
      ),
      streamStatus: v.picklist(['created', 'ready', 'active', 'inactive', 'error']),
    }),
  ),
  v.description('Brief description of the live stream status.'),
)

export type LiveStreamStatus = v.InferOutput<typeof LiveStreamStatusSchema>

export const LiveStreamSchema = v.pipe(
  v.object({
    cdn: v.optional(
      v.pipe(
        CdnSettingsSchema,
        v.description(
          "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
        ),
      ),
    ),
    contentDetails: v.optional(
      v.pipe(
        LiveStreamContentDetailsSchema,
        v.description(
          'The content_details object contains information about the stream, including the closed captions ingestion URL.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube assigns to uniquely identify the stream.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#liveStream'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        LiveStreamSnippetSchema,
        v.description(
          'The snippet object contains basic details about the stream, including its channel, title, and description.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        LiveStreamStatusSchema,
        v.description("The status object contains information about live stream's status."),
      ),
    ),
  }),
  v.description('A live stream describes a live ingestion point.'),
)

export type LiveStream = v.InferOutput<typeof LiveStreamSchema>

export const LiveStreamListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(LiveStreamSchema),
      v.description('A list of live streams that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#liveStreamListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStreamListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(PageInfoSchema),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type LiveStreamListResponse = v.InferOutput<typeof LiveStreamListResponseSchema>

export const MembershipsDurationSchema = v.partial(
  v.object({
    memberSince: v.pipe(
      v.string(),
      v.description(
        'The date and time when the user became a continuous member across all levels.',
      ),
    ),
    memberTotalDurationMonths: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The cumulative time the user has been a member across all levels in complete months (the time is rounded down to the nearest integer).',
      ),
    ),
  }),
)

export type MembershipsDuration = v.InferOutput<typeof MembershipsDurationSchema>

export const MembershipsDurationAtLevelSchema = v.partial(
  v.object({
    level: v.pipe(v.string(), v.description('Pricing level ID.')),
    memberSince: v.pipe(
      v.string(),
      v.description(
        'The date and time when the user became a continuous member for the given level.',
      ),
    ),
    memberTotalDurationMonths: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The cumulative time the user has been a member for the given level in complete months (the time is rounded down to the nearest integer).',
      ),
    ),
  }),
)

export type MembershipsDurationAtLevel = v.InferOutput<typeof MembershipsDurationAtLevelSchema>

export const MembershipsDetailsSchema = v.partial(
  v.object({
    accessibleLevels: v.pipe(
      v.array(v.string()),
      v.description(
        'Ids of all levels that the user has access to. This includes the currently active level and all other levels that are included because of a higher purchase.',
      ),
    ),
    highestAccessibleLevel: v.pipe(
      v.string(),
      v.description('Id of the highest level that the user has access to at the moment.'),
    ),
    highestAccessibleLevelDisplayName: v.pipe(
      v.string(),
      v.description(
        'Display name for the highest level that the user has access to at the moment.',
      ),
    ),
    membershipsDuration: v.pipe(
      MembershipsDurationSchema,
      v.description(
        'Data about memberships duration without taking into consideration pricing levels.',
      ),
    ),
    membershipsDurationAtLevels: v.pipe(
      v.array(MembershipsDurationAtLevelSchema),
      v.description('Data about memberships duration on particular pricing levels.'),
    ),
  }),
)

export type MembershipsDetails = v.InferOutput<typeof MembershipsDetailsSchema>

export const MemberSnippetSchema = v.partial(
  v.object({
    creatorChannelId: v.pipe(
      v.string(),
      v.description("The id of the channel that's offering memberships."),
    ),
    memberDetails: v.pipe(ChannelProfileDetailsSchema, v.description('Details about the member.')),
    membershipsDetails: v.pipe(
      MembershipsDetailsSchema,
      v.description("Details about the user's membership."),
    ),
  }),
)

export type MemberSnippet = v.InferOutput<typeof MemberSnippetSchema>

export const MemberSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#member'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#member".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        MemberSnippetSchema,
        v.description('The snippet object contains basic details about the member.'),
      ),
    ),
  }),
  v.description(
    'A *member* resource represents a member for a YouTube channel. A member provides recurring monetary support to a creator and receives special benefits.',
  ),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MemberListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(MemberSchema),
      v.description('A list of members that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#memberListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#memberListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(PageInfoSchema),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type MemberListResponse = v.InferOutput<typeof MemberListResponseSchema>

export const MembershipsLevelSnippetSchema = v.partial(
  v.object({
    creatorChannelId: v.pipe(
      v.string(),
      v.description("The id of the channel that's offering channel memberships."),
    ),
    levelDetails: v.pipe(LevelDetailsSchema, v.description('Details about the pricing level.')),
  }),
)

export type MembershipsLevelSnippet = v.InferOutput<typeof MembershipsLevelSnippetSchema>

export const MembershipsLevelSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube assigns to uniquely identify the memberships level.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#membershipsLevel'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        MembershipsLevelSnippetSchema,
        v.description('The snippet object contains basic details about the level.'),
      ),
    ),
  }),
  v.description(
    'A *membershipsLevel* resource represents an offer made by YouTube creators for their fans. Users can become members of the channel by joining one of the available levels. They will provide recurring monetary support and receives special benefits.',
  ),
)

export type MembershipsLevel = v.InferOutput<typeof MembershipsLevelSchema>

export const MembershipsLevelListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(MembershipsLevelSchema),
      v.description('A list of pricing levels offered by a creator to the fans.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#membershipsLevelListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
    ),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type MembershipsLevelListResponse = v.InferOutput<typeof MembershipsLevelListResponseSchema>

export const PlaylistContentDetailsSchema = v.partial(
  v.object({
    itemCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The number of videos in the playlist.'),
    ),
  }),
)

export type PlaylistContentDetails = v.InferOutput<typeof PlaylistContentDetailsSchema>

export const PlaylistLocalizationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description("The localized strings for playlist's description."),
      ),
      title: v.pipe(v.string(), v.description("The localized strings for playlist's title.")),
    }),
  ),
  v.description('Playlist localization setting'),
)

export type PlaylistLocalization = v.InferOutput<typeof PlaylistLocalizationSchema>

export const PlaylistPlayerSchema = v.partial(
  v.object({
    embedHtml: v.pipe(
      v.string(),
      v.description('An <iframe> tag that embeds a player that will play the playlist.'),
    ),
  }),
)

export type PlaylistPlayer = v.InferOutput<typeof PlaylistPlayerSchema>

export const PlaylistSnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the channel that published the playlist.',
        ),
      ),
      channelTitle: v.pipe(
        v.string(),
        v.description('The channel title of the channel that the video belongs to.'),
      ),
      defaultLanguage: v.pipe(
        v.string(),
        v.description("The language of the playlist's default title and description."),
      ),
      description: v.pipe(v.string(), v.description("The playlist's description.")),
      localized: v.pipe(
        PlaylistLocalizationSchema,
        v.description('Localized title and description, read-only.'),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the playlist was created.'),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('Keyword tags associated with the playlist.'),
        v.metadata({ deprecated: true }),
      ),
      thumbnailVideoId: v.pipe(
        v.string(),
        v.description(
          'Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.',
        ),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the playlist. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
        ),
      ),
      title: v.pipe(v.string(), v.description("The playlist's title.")),
    }),
  ),
  v.description('Basic details about a playlist, including title, description and thumbnails.'),
)

export type PlaylistSnippet = v.InferOutput<typeof PlaylistSnippetSchema>

export const PlaylistStatusSchema = v.partial(
  v.object({
    privacyStatus: v.pipe(
      v.picklist(['public', 'unlisted', 'private']),
      v.description("The playlist's privacy status."),
    ),
  }),
)

export type PlaylistStatus = v.InferOutput<typeof PlaylistStatusSchema>

export const PlaylistSchema = v.pipe(
  v.object({
    contentDetails: v.optional(
      v.pipe(
        PlaylistContentDetailsSchema,
        v.description('The contentDetails object contains information like video count.'),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the playlist.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#playlist'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
      ),
    ),
    localizations: v.optional(
      v.pipe(
        v.record(v.string(), PlaylistLocalizationSchema),
        v.description('Localizations for different languages'),
      ),
    ),
    player: v.optional(
      v.pipe(
        PlaylistPlayerSchema,
        v.description(
          'The player object contains information that you would use to play the playlist in an embedded player.',
        ),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        PlaylistSnippetSchema,
        v.description(
          'The snippet object contains basic details about the playlist, such as its title and description.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        PlaylistStatusSchema,
        v.description('The status object contains status information for the playlist.'),
      ),
    ),
  }),
  v.description(
    "A *playlist* resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. A playlist can contain up to 200 videos, and YouTube does not limit the number of playlists that each user creates. By default, playlists are publicly visible to other users, but playlists can be public or private. YouTube also uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods.",
  ),
)

export type Playlist = v.InferOutput<typeof PlaylistSchema>

export const PlaylistImageSnippetSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The image height.'),
      ),
      playlistId: v.pipe(
        v.string(),
        v.description('The Playlist ID of the playlist this image is associated with.'),
      ),
      type: v.pipe(v.literal('hero'), v.description('The image type.')),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The image width.'),
      ),
    }),
  ),
  v.description(
    "A *playlistImage* resource identifies another resource, such as a image, that is associated with a playlist. In addition, the playlistImage resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistImages.list method to retrieve image data for any of those playlists. You can also add or remove images from those lists by calling the playlistImages.insert and playlistImages.delete methods.",
  ),
)

export type PlaylistImageSnippet = v.InferOutput<typeof PlaylistImageSnippetSchema>

export const PlaylistImageSchema = v.object({
  id: v.optional(
    v.pipe(v.string(), v.description('Identifies this resource (playlist id and image type).')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#playlistImage'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
    ),
  ),
  snippet: v.optional(PlaylistImageSnippetSchema),
})

export type PlaylistImage = v.InferOutput<typeof PlaylistImageSchema>

export const PlaylistImageListResponseSchema = v.object({
  items: v.optional(v.array(PlaylistImageSchema)),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#playlistImageListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImageListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
})

export type PlaylistImageListResponse = v.InferOutput<typeof PlaylistImageListResponseSchema>

export const PlaylistItemContentDetailsSchema = v.partial(
  v.object({
    endAt: v.pipe(
      v.string(),
      v.description(
        'The time, measured in seconds from the start of the video, when the video should stop playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) By default, assume that the video.endTime is the end of the video.',
      ),
      v.metadata({ deprecated: true }),
    ),
    note: v.pipe(v.string(), v.description('A user-generated note for this item.')),
    startAt: v.pipe(
      v.string(),
      v.description(
        'The time, measured in seconds from the start of the video, when the video should start playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) The default value is 0.',
      ),
      v.metadata({ deprecated: true }),
    ),
    videoId: v.pipe(
      v.string(),
      v.description(
        'The ID that YouTube uses to uniquely identify a video. To retrieve the video resource, set the id query parameter to this value in your API request.',
      ),
    ),
    videoPublishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time that the video was published to YouTube.'),
    ),
  }),
)

export type PlaylistItemContentDetails = v.InferOutput<typeof PlaylistItemContentDetailsSchema>

export const PlaylistItemSnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the user that added the item to the playlist.',
        ),
      ),
      channelTitle: v.pipe(
        v.string(),
        v.description('Channel title for the channel that the playlist item belongs to.'),
      ),
      description: v.pipe(v.string(), v.description("The item's description.")),
      playlistId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify thGe playlist that the playlist item is in.',
        ),
      ),
      position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'The order in which the item appears in the playlist. The value uses a zero-based index, so the first item has a position of 0, the second item has a position of 1, and so forth.',
        ),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the item was added to the playlist.'),
      ),
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The id object contains information that can be used to uniquely identify the resource that is included in the playlist as the playlist item.',
        ),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the playlist item. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
        ),
      ),
      title: v.pipe(v.string(), v.description("The item's title.")),
      videoOwnerChannelId: v.pipe(
        v.string(),
        v.description('Channel id for the channel this video belongs to.'),
      ),
      videoOwnerChannelTitle: v.pipe(
        v.string(),
        v.description('Channel title for the channel this video belongs to.'),
      ),
    }),
  ),
  v.description(
    'Basic details about a playlist, including title, description and thumbnails. Basic details of a YouTube Playlist item provided by the author. Next ID: 15',
  ),
)

export type PlaylistItemSnippet = v.InferOutput<typeof PlaylistItemSnippetSchema>

export const PlaylistItemStatusSchema = v.pipe(
  v.partial(
    v.object({
      privacyStatus: v.pipe(
        v.picklist(['public', 'unlisted', 'private']),
        v.description("This resource's privacy status."),
      ),
    }),
  ),
  v.description("Information about the playlist item's privacy status."),
)

export type PlaylistItemStatus = v.InferOutput<typeof PlaylistItemStatusSchema>

export const PlaylistItemSchema = v.pipe(
  v.object({
    contentDetails: v.optional(
      v.pipe(
        PlaylistItemContentDetailsSchema,
        v.description(
          'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the playlist item.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#playlistItem'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        PlaylistItemSnippetSchema,
        v.description(
          'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        PlaylistItemStatusSchema,
        v.description(
          "The status object contains information about the playlist item's privacy status.",
        ),
      ),
    ),
  }),
  v.description(
    "A *playlistItem* resource identifies another resource, such as a video, that is included in a playlist. In addition, the playlistItem resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods. For example, if a user gives a positive rating to a video, you would insert that video into the liked videos playlist for that user's channel.",
  ),
)

export type PlaylistItem = v.InferOutput<typeof PlaylistItemSchema>

export const PlaylistItemListResponseSchema = v.object({
  etag: v.optional(v.string()),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(PlaylistItemSchema),
      v.description('A list of playlist items that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#playlistItemListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItemListResponse". Etag of this resource.',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(TokenPaginationSchema),
  visitorId: v.optional(v.pipe(v.string(), v.description('The visitorId identifies the visitor.'))),
})

export type PlaylistItemListResponse = v.InferOutput<typeof PlaylistItemListResponseSchema>

export const PlaylistListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(PlaylistSchema),
      v.description('A list of playlists that match the request criteria'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#playlistListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type PlaylistListResponse = v.InferOutput<typeof PlaylistListResponseSchema>

export const SearchResultSnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description(
          'The value that YouTube uses to uniquely identify the channel that published the resource that the search result identifies.',
        ),
      ),
      channelTitle: v.pipe(
        v.string(),
        v.description(
          'The title of the channel that published the resource that the search result identifies.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A description of the search result.')),
      liveBroadcastContent: v.pipe(
        v.picklist(['none', 'upcoming', 'live', 'completed']),
        v.description(
          'It indicates if the resource (video or channel) has upcoming/active live broadcast content. Or it\'s "none" if there is not any upcoming/active live broadcasts.',
        ),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The creation date and time of the resource that the search result identifies.',
        ),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the search result. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of the search result.')),
    }),
  ),
  v.description(
    'Basic details about a search result, including title, description and thumbnails of the item referenced by the search result.',
  ),
)

export type SearchResultSnippet = v.InferOutput<typeof SearchResultSnippetSchema>

export const SearchResultSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description(
          'The id object contains information that can be used to uniquely identify the resource that matches the search request.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#searchResult'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#searchResult".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        SearchResultSnippetSchema,
        v.description(
          "The snippet object contains basic details about a search result, such as its title or description. For example, if the search result is a video, then the title will be the video's title and the description will be the video's description.",
        ),
      ),
    ),
  }),
  v.description(
    'A search result contains information about a YouTube video, channel, or playlist that matches the search parameters specified in an API request. While a search result points to a uniquely identifiable resource, like a video, it does not have its own persistent data.',
  ),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const SearchListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(SearchResultSchema),
      v.description('Pagination information for token pagination.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#searchListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#searchListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  regionCode: v.optional(v.string()),
  tokenPagination: v.optional(TokenPaginationSchema),
  visitorId: v.optional(v.pipe(v.string(), v.description('The visitorId identifies the visitor.'))),
})

export type SearchListResponse = v.InferOutput<typeof SearchListResponseSchema>

export const SubscriptionContentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      activityType: v.pipe(
        v.picklist(['subscriptionActivityTypeUnspecified', 'all', 'uploads']),
        v.description('The type of activity this subscription is for (only uploads, everything).'),
      ),
      newItemCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'The number of new items in the subscription since its content was last read.',
        ),
      ),
      totalItemCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The approximate number of items that the subscription points to.'),
      ),
    }),
  ),
  v.description('Details about the content to witch a subscription refers.'),
)

export type SubscriptionContentDetails = v.InferOutput<typeof SubscriptionContentDetailsSchema>

export const SubscriptionSnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.description("The ID that YouTube uses to uniquely identify the subscriber's channel."),
      ),
      channelTitle: v.pipe(
        v.string(),
        v.description('Channel title for the channel that the subscription belongs to.'),
      ),
      description: v.pipe(v.string(), v.description("The subscription's details.")),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the subscription was created.'),
      ),
      resourceId: v.pipe(
        ResourceIdSchema,
        v.description(
          'The id object contains information about the channel that the user subscribed to.',
        ),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
        ),
      ),
      title: v.pipe(v.string(), v.description("The subscription's title.")),
    }),
  ),
  v.description(
    'Basic details about a subscription, including title, description and thumbnails of the subscribed item.',
  ),
)

export type SubscriptionSnippet = v.InferOutput<typeof SubscriptionSnippetSchema>

export const SubscriptionSubscriberSnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelId: v.pipe(v.string(), v.description('The channel ID of the subscriber.')),
      description: v.pipe(v.string(), v.description('The description of the subscriber.')),
      thumbnails: v.pipe(ThumbnailDetailsSchema, v.description('Thumbnails for this subscriber.')),
      title: v.pipe(v.string(), v.description('The title of the subscriber.')),
    }),
  ),
  v.description(
    "Basic details about a subscription's subscriber including title, description, channel ID and thumbnails.",
  ),
)

export type SubscriptionSubscriberSnippet = v.InferOutput<
  typeof SubscriptionSubscriberSnippetSchema
>

export const SubscriptionSchema = v.pipe(
  v.object({
    contentDetails: v.optional(
      v.pipe(
        SubscriptionContentDetailsSchema,
        v.description(
          'The contentDetails object contains basic statistics about the subscription.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the subscription.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#subscription'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        SubscriptionSnippetSchema,
        v.description(
          'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
        ),
      ),
    ),
    subscriberSnippet: v.optional(
      v.pipe(
        SubscriptionSubscriberSnippetSchema,
        v.description('The subscriberSnippet object contains basic details about the subscriber.'),
      ),
    ),
  }),
  v.description(
    'A *subscription* resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.',
  ),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(SubscriptionSchema),
      v.description('A list of subscriptions that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#subscriptionListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#subscriptionListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(PageInfoSchema),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type SubscriptionListResponse = v.InferOutput<typeof SubscriptionListResponseSchema>

export const SuperChatEventSnippetSchema = v.partial(
  v.object({
    amountMicros: v.pipe(
      v.string(),
      v.description(
        'The purchase amount, in micros of the purchase currency. e.g., 1 is represented as 1000000.',
      ),
    ),
    channelId: v.pipe(v.string(), v.description('Channel id where the event occurred.')),
    commentText: v.pipe(
      v.string(),
      v.description('The text contents of the comment left by the user.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the event occurred.'),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency in which the purchase was made. ISO 4217.'),
    ),
    displayString: v.pipe(
      v.string(),
      v.description(
        'A rendered string that displays the purchase amount and currency (e.g., "$1.00"). The string is rendered for the given language.',
      ),
    ),
    isSuperStickerEvent: v.pipe(
      v.boolean(),
      v.description('True if this event is a Super Sticker event.'),
    ),
    messageType: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'The tier for the paid message, which is based on the amount of money spent to purchase the message.',
      ),
    ),
    superStickerMetadata: v.pipe(
      SuperStickerMetadataSchema,
      v.description(
        'If this event is a Super Sticker event, this field will contain metadata about the Super Sticker.',
      ),
    ),
    supporterDetails: v.pipe(
      ChannelProfileDetailsSchema,
      v.description('Details about the supporter.'),
    ),
  }),
)

export type SuperChatEventSnippet = v.InferOutput<typeof SuperChatEventSnippetSchema>

export const SuperChatEventSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube assigns to uniquely identify the Super Chat event.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#superChatEvent'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEvent"`.',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        SuperChatEventSnippetSchema,
        v.description('The `snippet` object contains basic details about the Super Chat event.'),
      ),
    ),
  }),
  v.description(
    'A `__superChatEvent__` resource represents a Super Chat purchase on a YouTube channel.',
  ),
)

export type SuperChatEvent = v.InferOutput<typeof SuperChatEventSchema>

export const SuperChatEventListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(SuperChatEventSchema),
      v.description('A list of Super Chat purchases that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#superChatEventListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#superChatEventListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(PageInfoSchema),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type SuperChatEventListResponse = v.InferOutput<typeof SuperChatEventListResponseSchema>

export const TestItemTestItemSnippetSchema = v.partial(v.object({}))

export type TestItemTestItemSnippet = v.InferOutput<typeof TestItemTestItemSnippetSchema>

export const TestItemSchema = v.partial(
  v.object({
    featuredPart: v.boolean(),
    gaia: v.string(),
    id: v.string(),
    snippet: TestItemTestItemSnippetSchema,
  }),
)

export type TestItem = v.InferOutput<typeof TestItemSchema>

export const ThirdPartyLinkSnippetSchema = v.pipe(
  v.partial(
    v.object({
      channelToStoreLink: v.pipe(
        ChannelToStoreLinkDetailsSchema,
        v.description(
          'Information specific to a link between a channel and a store on a merchandising platform.',
        ),
      ),
      type: v.pipe(
        v.picklist(['linkUnspecified', 'channelToStoreLink']),
        v.description('Type of the link named after the entities that are being linked.'),
      ),
    }),
  ),
  v.description(
    'Basic information about a third party account link, including its type and type-specific information.',
  ),
)

export type ThirdPartyLinkSnippet = v.InferOutput<typeof ThirdPartyLinkSnippetSchema>

export const ThirdPartyLinkStatusSchema = v.pipe(
  v.partial(v.object({ linkStatus: v.picklist(['unknown', 'failed', 'pending', 'linked']) })),
  v.description(
    'The third-party link status object contains information about the status of the link.',
  ),
)

export type ThirdPartyLinkStatus = v.InferOutput<typeof ThirdPartyLinkStatusSchema>

export const ThirdPartyLinkSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource'))),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#thirdPartyLink'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
      ),
    ),
    linkingToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
        ),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        ThirdPartyLinkSnippetSchema,
        v.description(
          'The snippet object contains basic details about the third- party account link.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        ThirdPartyLinkStatusSchema,
        v.description('The status object contains information about the status of the link.'),
      ),
    ),
  }),
  v.description(
    'A *third party account link* resource represents a link between a YouTube account or a channel and an account on a third-party service.',
  ),
)

export type ThirdPartyLink = v.InferOutput<typeof ThirdPartyLinkSchema>

export const ThirdPartyLinkListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  items: v.optional(v.array(ThirdPartyLinkSchema)),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#thirdPartyLinkListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLinkListResponse".',
    ),
  ),
})

export type ThirdPartyLinkListResponse = v.InferOutput<typeof ThirdPartyLinkListResponseSchema>

export const ThumbnailSetResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(v.array(ThumbnailDetailsSchema), v.description('A list of thumbnails.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#thumbnailSetResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#thumbnailSetResponse".',
    ),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type ThumbnailSetResponse = v.InferOutput<typeof ThumbnailSetResponseSchema>

export const VideoAgeGatingSchema = v.partial(
  v.object({
    alcoholContent: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.',
      ),
    ),
    restricted: v.pipe(
      v.boolean(),
      v.description(
        "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
      ),
    ),
    videoGameRating: v.pipe(
      v.picklist(['anyone', 'm15Plus', 'm16Plus', 'm17Plus']),
      v.description('Video game rating, if any.'),
    ),
  }),
)

export type VideoAgeGating = v.InferOutput<typeof VideoAgeGatingSchema>

export const VideoContentDetailsRegionRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      allowed: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.',
        ),
      ),
      blocked: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.',
        ),
      ),
    }),
  ),
  v.description('DEPRECATED Region restriction of the video.'),
)

export type VideoContentDetailsRegionRestriction = v.InferOutput<
  typeof VideoContentDetailsRegionRestrictionSchema
>

export const VideoContentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(
        v.picklist(['true', 'false']),
        v.description('The value of captions indicates whether the video has captions or not.'),
      ),
      contentRating: v.pipe(
        ContentRatingSchema,
        v.description(
          'Specifies the ratings that the video received under various rating schemes.',
        ),
      ),
      countryRestriction: v.pipe(
        AccessPolicySchema,
        v.description(
          'The countryRestriction object contains information about the countries where a video is (or is not) viewable.',
        ),
      ),
      definition: v.pipe(
        v.picklist(['sd', 'hd']),
        v.description(
          'The value of definition indicates whether the video is available in high definition or only in standard definition.',
        ),
      ),
      dimension: v.pipe(
        v.string(),
        v.description(
          'The value of dimension indicates whether the video is available in 3D or in 2D.',
        ),
      ),
      duration: v.pipe(
        v.string(),
        v.description(
          'The length of the video. The tag value is an ISO 8601 duration in the format PT#M#S, in which the letters PT indicate that the value specifies a period of time, and the letters M and S refer to length in minutes and seconds, respectively. The # characters preceding the M and S letters are both integers that specify the number of minutes (or seconds) of the video. For example, a value of PT15M51S indicates that the video is 15 minutes and 51 seconds long.',
        ),
      ),
      hasCustomThumbnail: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.',
        ),
      ),
      licensedContent: v.pipe(
        v.boolean(),
        v.description(
          'The value of is_license_content indicates whether the video is licensed content.',
        ),
      ),
      projection: v.pipe(
        v.picklist(['rectangular', '360']),
        v.description('Specifies the projection format of the video.'),
      ),
      regionRestriction: v.pipe(
        VideoContentDetailsRegionRestrictionSchema,
        v.description(
          'The regionRestriction object contains information about the countries where a video is (or is not) viewable. The object will contain either the contentDetails.regionRestriction.allowed property or the contentDetails.regionRestriction.blocked property.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Details about the content of a YouTube Video.'),
)

export type VideoContentDetails = v.InferOutput<typeof VideoContentDetailsSchema>

export const VideoFileDetailsAudioStreamSchema = v.pipe(
  v.partial(
    v.object({
      bitrateBps: v.pipe(
        v.string(),
        v.description("The audio stream's bitrate, in bits per second."),
      ),
      channelCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The number of audio channels that the stream contains.'),
      ),
      codec: v.pipe(v.string(), v.description('The audio codec that the stream uses.')),
      vendor: v.pipe(
        v.string(),
        v.description(
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
        ),
      ),
    }),
  ),
  v.description('Information about an audio stream.'),
)

export type VideoFileDetailsAudioStream = v.InferOutput<typeof VideoFileDetailsAudioStreamSchema>

export const VideoFileDetailsVideoStreamSchema = v.pipe(
  v.partial(
    v.object({
      aspectRatio: v.pipe(
        v.number(),
        v.description(
          "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
        ),
      ),
      bitrateBps: v.pipe(
        v.string(),
        v.description("The video stream's bitrate, in bits per second."),
      ),
      codec: v.pipe(v.string(), v.description('The video codec that the stream uses.')),
      frameRateFps: v.pipe(
        v.number(),
        v.description("The video stream's frame rate, in frames per second."),
      ),
      heightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description("The encoded video content's height in pixels."),
      ),
      rotation: v.pipe(
        v.picklist(['none', 'clockwise', 'upsideDown', 'counterClockwise', 'other']),
        v.description(
          'The amount that YouTube needs to rotate the original source content to properly display the video.',
        ),
      ),
      vendor: v.pipe(
        v.string(),
        v.description(
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
        ),
      ),
      widthPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as width_pixels / height_pixels.",
        ),
      ),
    }),
  ),
  v.description('Information about a video stream.'),
)

export type VideoFileDetailsVideoStream = v.InferOutput<typeof VideoFileDetailsVideoStreamSchema>

export const VideoFileDetailsSchema = v.pipe(
  v.partial(
    v.object({
      audioStreams: v.pipe(
        v.array(VideoFileDetailsAudioStreamSchema),
        v.description(
          'A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.',
        ),
      ),
      bitrateBps: v.pipe(
        v.string(),
        v.description(
          "The uploaded video file's combined (video and audio) bitrate in bits per second.",
        ),
      ),
      container: v.pipe(v.string(), v.description("The uploaded video file's container format.")),
      creationTime: v.pipe(
        v.string(),
        v.description(
          'The date and time when the uploaded video file was created. The value is specified in ISO 8601 format. Currently, the following ISO 8601 formats are supported: - Date only: YYYY-MM-DD - Naive time: YYYY-MM-DDTHH:MM:SS - Time with timezone: YYYY-MM-DDTHH:MM:SS+HH:MM ',
        ),
      ),
      durationMs: v.pipe(
        v.string(),
        v.description('The length of the uploaded video in milliseconds.'),
      ),
      fileName: v.pipe(
        v.string(),
        v.description(
          "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
        ),
      ),
      fileSize: v.pipe(
        v.string(),
        v.description(
          "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
        ),
      ),
      fileType: v.pipe(
        v.picklist(['video', 'audio', 'image', 'archive', 'document', 'project', 'other']),
        v.description(
          "The uploaded file's type as detected by YouTube's video processing engine. Currently, YouTube only processes video files, but this field is present whether a video file or another type of file was uploaded.",
        ),
      ),
      videoStreams: v.pipe(
        v.array(VideoFileDetailsVideoStreamSchema),
        v.description(
          'A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes original video file properties, including technical details about audio and video streams, but also metadata information like content length, digitization time, or geotagging information.',
  ),
)

export type VideoFileDetails = v.InferOutput<typeof VideoFileDetailsSchema>

export const VideoLiveStreamingDetailsSchema = v.pipe(
  v.partial(
    v.object({
      activeLiveChatId: v.pipe(
        v.string(),
        v.description(
          'The ID of the currently active live chat attached to this video. This field is filled only if the video is a currently live broadcast that has live chat. Once the broadcast transitions to complete this field will be removed and the live chat closed down. For persistent broadcasts that live chat id will no longer be tied to this video but rather to the new video being displayed at the persistent page.',
        ),
      ),
      actualEndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time that the broadcast actually ended. This value will not be available until the broadcast is over.',
        ),
      ),
      actualStartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time that the broadcast actually started. This value will not be available until the broadcast begins.',
        ),
      ),
      concurrentViewers: v.pipe(
        v.string(),
        v.description(
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
        ),
      ),
      scheduledEndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to contiue indefinitely.',
        ),
      ),
      scheduledStartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time that the broadcast is scheduled to begin.'),
      ),
    }),
  ),
  v.description('Details about the live streaming metadata.'),
)

export type VideoLiveStreamingDetails = v.InferOutput<typeof VideoLiveStreamingDetailsSchema>

export const VideoLocalizationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description("Localized version of the video's description."),
      ),
      title: v.pipe(v.string(), v.description("Localized version of the video's title.")),
    }),
  ),
  v.description('Localized versions of certain video properties (e.g. title).'),
)

export type VideoLocalization = v.InferOutput<typeof VideoLocalizationSchema>

export const VideoMonetizationDetailsSchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(
        AccessPolicySchema,
        v.description('The value of access indicates whether the video can be monetized or not.'),
      ),
    }),
  ),
  v.description('Details about monetization of a YouTube Video.'),
)

export type VideoMonetizationDetails = v.InferOutput<typeof VideoMonetizationDetailsSchema>

export const VideoPlayerSchema = v.pipe(
  v.partial(
    v.object({
      embedHeight: v.string(),
      embedHtml: v.pipe(
        v.string(),
        v.description('An <iframe> tag that embeds a player that will play the video.'),
      ),
      embedWidth: v.pipe(v.string(), v.description('The embed width')),
    }),
  ),
  v.description('Player to be used for a video playback.'),
)

export type VideoPlayer = v.InferOutput<typeof VideoPlayerSchema>

export const VideoProcessingDetailsProcessingProgressSchema = v.pipe(
  v.partial(
    v.object({
      partsProcessed: v.pipe(
        v.string(),
        v.description(
          'The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating: 100 * parts_processed / parts_total Note that since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, it is possible that the calculated progress could periodically decrease while YouTube processes a video.',
        ),
      ),
      partsTotal: v.pipe(
        v.string(),
        v.description(
          'An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.',
        ),
      ),
      timeLeftMs: v.pipe(
        v.string(),
        v.description(
          'An estimate of the amount of time, in millseconds, that YouTube needs to finish processing the video.',
        ),
      ),
    }),
  ),
  v.description('Video processing progress and completion time estimate.'),
)

export type VideoProcessingDetailsProcessingProgress = v.InferOutput<
  typeof VideoProcessingDetailsProcessingProgressSchema
>

export const VideoProcessingDetailsSchema = v.pipe(
  v.partial(
    v.object({
      editorSuggestionsAvailability: v.pipe(
        v.string(),
        v.description(
          'This value indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.',
        ),
      ),
      fileDetailsAvailability: v.pipe(
        v.string(),
        v.description(
          "This value indicates whether file details are available for the uploaded video. You can retrieve a video's file details by requesting the fileDetails part in your videos.list() request.",
        ),
      ),
      processingFailureReason: v.pipe(
        v.picklist(['uploadFailed', 'transcodeFailed', 'streamingFailed', 'other']),
        v.description(
          "The reason that YouTube failed to process the video. This property will only have a value if the processingStatus property's value is failed.",
        ),
      ),
      processingIssuesAvailability: v.pipe(
        v.string(),
        v.description(
          "This value indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the the video, warnings that explain video processing problems, or errors that cause video processing problems. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
        ),
      ),
      processingProgress: v.pipe(
        VideoProcessingDetailsProcessingProgressSchema,
        v.description(
          "The processingProgress object contains information about the progress YouTube has made in processing the video. The values are really only relevant if the video's processing status is processing.",
        ),
      ),
      processingStatus: v.pipe(
        v.picklist(['processing', 'succeeded', 'failed', 'terminated']),
        v.description(
          "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
        ),
      ),
      tagSuggestionsAvailability: v.pipe(
        v.string(),
        v.description(
          "This value indicates whether keyword (tag) suggestions are available for the video. Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
        ),
      ),
      thumbnailsAvailability: v.pipe(
        v.string(),
        v.description(
          'This value indicates whether thumbnail images have been generated for the video.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes processing status and progress and availability of some other Video resource parts.',
  ),
)

export type VideoProcessingDetails = v.InferOutput<typeof VideoProcessingDetailsSchema>

export const VideoProjectDetailsSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'DEPRECATED. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
  ),
)

export type VideoProjectDetails = v.InferOutput<typeof VideoProjectDetailsSchema>

export const VideoRecordingDetailsSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        GeoPointSchema,
        v.description('The geolocation information associated with the video.'),
      ),
      locationDescription: v.pipe(
        v.string(),
        v.description('The text description of the location where the video was recorded.'),
      ),
      recordingDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the video was recorded.'),
      ),
    }),
  ),
  v.description('Recording information associated with the video.'),
)

export type VideoRecordingDetails = v.InferOutput<typeof VideoRecordingDetailsSchema>

export const VideoSnippetSchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description('The YouTube video category associated with the video.'),
      ),
      channelId: v.pipe(
        v.string(),
        v.description(
          'The ID that YouTube uses to uniquely identify the channel that the video was uploaded to.',
        ),
      ),
      channelTitle: v.pipe(
        v.string(),
        v.description('Channel title for the channel that the video belongs to.'),
      ),
      defaultAudioLanguage: v.pipe(
        v.string(),
        v.description(
          "The default_audio_language property specifies the language spoken in the video's default audio track.",
        ),
      ),
      defaultLanguage: v.pipe(
        v.string(),
        v.description("The language of the videos's default snippet."),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The video's description. @mutable youtube.videos.insert youtube.videos.update",
        ),
      ),
      liveBroadcastContent: v.pipe(
        v.picklist(['none', 'upcoming', 'live', 'completed']),
        v.description(
          'Indicates if the video is an upcoming/active live broadcast. Or it\'s "none" if the video is not an upcoming/active live broadcast.',
        ),
      ),
      localized: v.pipe(
        VideoLocalizationSchema,
        v.description(
          'Localized snippet selected with the hl parameter. If no such localization exists, this field is populated with the default snippet. (Read-only)',
        ),
      ),
      publishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the video was uploaded.'),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('A list of keyword tags associated with the video. Tags may contain spaces.'),
      ),
      thumbnails: v.pipe(
        ThumbnailDetailsSchema,
        v.description(
          'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description("The video's title. @mutable youtube.videos.insert youtube.videos.update"),
      ),
    }),
  ),
  v.description(
    'Basic details about a video, including title, description, uploader, thumbnails and category.',
  ),
)

export type VideoSnippet = v.InferOutput<typeof VideoSnippetSchema>

export const VideoStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      commentCount: v.pipe(v.string(), v.description('The number of comments for the video.')),
      dislikeCount: v.pipe(
        v.string(),
        v.description(
          'The number of users who have indicated that they disliked the video by giving it a negative rating.',
        ),
      ),
      favoriteCount: v.pipe(
        v.string(),
        v.description(
          'The number of users who currently have the video marked as a favorite video.',
        ),
        v.metadata({ deprecated: true }),
      ),
      likeCount: v.pipe(
        v.string(),
        v.description(
          'The number of users who have indicated that they liked the video by giving it a positive rating.',
        ),
      ),
      viewCount: v.pipe(
        v.string(),
        v.description('The number of times the video has been viewed.'),
      ),
    }),
  ),
  v.description(
    'Statistics about the video, such as the number of times the video was viewed or liked.',
  ),
)

export type VideoStatistics = v.InferOutput<typeof VideoStatisticsSchema>

export const VideoStatusSchema = v.pipe(
  v.partial(
    v.object({
      embeddable: v.pipe(
        v.boolean(),
        v.description(
          'This value indicates if the video can be embedded on another website. @mutable youtube.videos.insert youtube.videos.update',
        ),
      ),
      failureReason: v.pipe(
        v.picklist([
          'conversion',
          'invalidFile',
          'emptyFile',
          'tooSmall',
          'codec',
          'uploadAborted',
        ]),
        v.description(
          'This value explains why a video failed to upload. This property is only present if the uploadStatus property indicates that the upload failed.',
        ),
      ),
      license: v.pipe(
        v.picklist(['youtube', 'creativeCommon']),
        v.description("The video's license. @mutable youtube.videos.insert youtube.videos.update"),
      ),
      madeForKids: v.boolean(),
      privacyStatus: v.pipe(
        v.picklist(['public', 'unlisted', 'private']),
        v.description("The video's privacy status."),
      ),
      publicStatsViewable: v.pipe(
        v.boolean(),
        v.description(
          'This value indicates if the extended video statistics on the watch page can be viewed by everyone. Note that the view count, likes, etc will still be visible if this is disabled. @mutable youtube.videos.insert youtube.videos.update',
        ),
      ),
      publishAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..',
        ),
      ),
      rejectionReason: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'This value explains why YouTube rejected an uploaded video. This property is only present if the uploadStatus property indicates that the upload was rejected.',
        ),
      ),
      selfDeclaredMadeForKids: v.boolean(),
      uploadStatus: v.pipe(
        v.picklist(['uploaded', 'processed', 'failed', 'rejected', 'deleted']),
        v.description('The status of the uploaded video.'),
      ),
    }),
  ),
  v.description('Basic details about a video category, such as its localized title. Next Id: 18'),
)

export type VideoStatus = v.InferOutput<typeof VideoStatusSchema>

export const VideoSuggestionsTagSuggestionSchema = v.pipe(
  v.partial(
    v.object({
      categoryRestricts: v.pipe(
        v.array(v.string()),
        v.description(
          'A set of video categories for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.',
        ),
      ),
      tag: v.pipe(v.string(), v.description('The keyword tag suggested for the video.')),
    }),
  ),
  v.description("A single tag suggestion with it's relevance information."),
)

export type VideoSuggestionsTagSuggestion = v.InferOutput<
  typeof VideoSuggestionsTagSuggestionSchema
>

export const VideoSuggestionsSchema = v.pipe(
  v.partial(
    v.object({
      editorSuggestions: v.pipe(
        v.array(
          v.picklist(['videoAutoLevels', 'videoStabilize', 'videoCrop', 'audioQuietAudioSwap']),
        ),
        v.description(
          'A list of video editing operations that might improve the video quality or playback experience of the uploaded video.',
        ),
      ),
      processingErrors: v.pipe(
        v.array(
          v.picklist([
            'audioFile',
            'imageFile',
            'projectFile',
            'notAVideoFile',
            'docFile',
            'archiveFile',
            'unsupportedSpatialAudioLayout',
          ]),
        ),
        v.description(
          "A list of errors that will prevent YouTube from successfully processing the uploaded video video. These errors indicate that, regardless of the video's current processing status, eventually, that status will almost certainly be failed.",
        ),
      ),
      processingHints: v.pipe(
        v.array(
          v.picklist([
            'nonStreamableMov',
            'sendBestQualityVideo',
            'sphericalVideo',
            'spatialAudio',
            'vrVideo',
            'hdrVideo',
          ]),
        ),
        v.description(
          "A list of suggestions that may improve YouTube's ability to process the video.",
        ),
      ),
      processingWarnings: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description(
          'A list of reasons why YouTube may have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube actually processes the uploaded video file. In addition, they identify issues that are unlikely to cause the video processing to fail but that might cause problems such as sync issues, video artifacts, or a missing audio track.',
        ),
      ),
      tagSuggestions: v.pipe(
        v.array(VideoSuggestionsTagSuggestionSchema),
        v.description(
          "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
        ),
      ),
    }),
  ),
  v.description(
    'Specifies suggestions on how to improve video content, including encoding hints, tag suggestions, and editor suggestions.',
  ),
)

export type VideoSuggestions = v.InferOutput<typeof VideoSuggestionsSchema>

export const VideoTopicDetailsSchema = v.pipe(
  v.partial(
    v.object({
      relevantTopicIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Similar to topic_id, except that these topics are merely relevant to the video. These are topics that may be mentioned in, or appear in the video. You can retrieve information about each topic using Freebase Topic API.',
        ),
      ),
      topicCategories: v.pipe(
        v.array(v.string()),
        v.description(
          "A list of Wikipedia URLs that provide a high-level description of the video's content.",
        ),
      ),
      topicIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of Freebase topic IDs that are centrally associated with the video. These are topics that are centrally featured in the video, and it can be said that the video is mainly about each of these. You can retrieve information about each topic using the < a href="http://wiki.freebase.com/wiki/Topic_API">Freebase Topic API.',
        ),
      ),
    }),
  ),
  v.description('Freebase topic information related to the video.'),
)

export type VideoTopicDetails = v.InferOutput<typeof VideoTopicDetailsSchema>

export const VideoSchema = v.pipe(
  v.object({
    ageGating: v.optional(
      v.pipe(
        VideoAgeGatingSchema,
        v.description(
          'Age restriction details related to a video. This data can only be retrieved by the video owner.',
        ),
      ),
    ),
    contentDetails: v.optional(
      v.pipe(
        VideoContentDetailsSchema,
        v.description(
          'The contentDetails object contains information about the video content, including the length of the video and its aspect ratio.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    fileDetails: v.optional(
      v.pipe(
        VideoFileDetailsSchema,
        v.description(
          "The fileDetails object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner.",
        ),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The ID that YouTube uses to uniquely identify the video.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#video'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
      ),
    ),
    liveStreamingDetails: v.optional(
      v.pipe(
        VideoLiveStreamingDetailsSchema,
        v.description(
          'The liveStreamingDetails object contains metadata about a live video broadcast. The object will only be present in a video resource if the video is an upcoming, live, or completed live broadcast.',
        ),
      ),
    ),
    localizations: v.optional(
      v.pipe(
        v.record(v.string(), VideoLocalizationSchema),
        v.description(
          'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
        ),
      ),
    ),
    monetizationDetails: v.optional(
      v.pipe(
        VideoMonetizationDetailsSchema,
        v.description(
          'The monetizationDetails object encapsulates information about the monetization status of the video.',
        ),
      ),
    ),
    player: v.optional(
      v.pipe(
        VideoPlayerSchema,
        v.description(
          'The player object contains information that you would use to play the video in an embedded player.',
        ),
      ),
    ),
    processingDetails: v.optional(
      v.pipe(
        VideoProcessingDetailsSchema,
        v.description(
          "The processingDetails object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the current processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The processingProgress object is designed to be polled so that the video uploaded can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
        ),
      ),
    ),
    projectDetails: v.optional(
      v.pipe(
        VideoProjectDetailsSchema,
        v.description(
          'The projectDetails object contains information about the project specific video metadata. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    recordingDetails: v.optional(
      v.pipe(
        VideoRecordingDetailsSchema,
        v.description(
          'The recordingDetails object encapsulates information about the location, date and address where the video was recorded.',
        ),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        VideoSnippetSchema,
        v.description(
          'The snippet object contains basic details about the video, such as its title, description, and category.',
        ),
      ),
    ),
    statistics: v.optional(
      v.pipe(
        VideoStatisticsSchema,
        v.description('The statistics object contains statistics about the video.'),
      ),
    ),
    status: v.optional(
      v.pipe(
        VideoStatusSchema,
        v.description(
          "The status object contains information about the video's uploading, processing, and privacy statuses.",
        ),
      ),
    ),
    suggestions: v.optional(
      v.pipe(
        VideoSuggestionsSchema,
        v.description(
          'The suggestions object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner.',
        ),
      ),
    ),
    topicDetails: v.optional(
      v.pipe(
        VideoTopicDetailsSchema,
        v.description(
          'The topicDetails object encapsulates information about Freebase topics associated with the video.',
        ),
      ),
    ),
  }),
  v.description('A *video* resource represents a YouTube video.'),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const VideoAbuseReportSchema = v.partial(
  v.object({
    comments: v.pipe(v.string(), v.description('Additional comments regarding the abuse report.')),
    language: v.pipe(v.string(), v.description('The language that the content was viewed in.')),
    reasonId: v.pipe(
      v.string(),
      v.description(
        'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
      ),
    ),
    secondaryReasonId: v.pipe(
      v.string(),
      v.description(
        'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
      ),
    ),
    videoId: v.pipe(
      v.string(),
      v.description('The ID that YouTube uses to uniquely identify the video.'),
    ),
  }),
)

export type VideoAbuseReport = v.InferOutput<typeof VideoAbuseReportSchema>

export const VideoAbuseReportSecondaryReasonSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of this abuse report secondary reason.')),
    label: v.pipe(
      v.string(),
      v.description('The localized label for this abuse report secondary reason.'),
    ),
  }),
)

export type VideoAbuseReportSecondaryReason = v.InferOutput<
  typeof VideoAbuseReportSecondaryReasonSchema
>

export const VideoAbuseReportReasonSnippetSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('The localized label belonging to this abuse report reason.'),
      ),
      secondaryReasons: v.pipe(
        v.array(VideoAbuseReportSecondaryReasonSchema),
        v.description(
          'The secondary reasons associated with this reason, if any are available. (There might be 0 or more.)',
        ),
      ),
    }),
  ),
  v.description('Basic details about a video category, such as its localized title.'),
)

export type VideoAbuseReportReasonSnippet = v.InferOutput<
  typeof VideoAbuseReportReasonSnippetSchema
>

export const VideoAbuseReportReasonSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(v.pipe(v.string(), v.description('The ID of this abuse report reason.'))),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#videoAbuseReportReason'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReason"`.',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        VideoAbuseReportReasonSnippetSchema,
        v.description('The `snippet` object contains basic details about the abuse report reason.'),
      ),
    ),
  }),
  v.description(
    'A `__videoAbuseReportReason__` resource identifies a reason that a video could be reported as abusive. Video abuse report reasons are used with `video.ReportAbuse`.',
  ),
)

export type VideoAbuseReportReason = v.InferOutput<typeof VideoAbuseReportReasonSchema>

export const VideoAbuseReportReasonListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(VideoAbuseReportReasonSchema),
      v.description('A list of valid abuse reasons that are used with `video.ReportAbuse`.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#videoAbuseReportReasonListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReasonListResponse"`.',
    ),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The `visitorId` identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type VideoAbuseReportReasonListResponse = v.InferOutput<
  typeof VideoAbuseReportReasonListResponseSchema
>

export const VideoCategorySnippetSchema = v.pipe(
  v.object({
    assignable: v.optional(v.boolean()),
    channelId: v.pipe(
      v.optional(v.string(), 'UCBR8-60-B28hp2BmDPdntcQ'),
      v.description('The YouTube channel that created the video category.'),
    ),
    title: v.optional(v.pipe(v.string(), v.description("The video category's title."))),
  }),
  v.description('Basic details about a video category, such as its localized title.'),
)

export type VideoCategorySnippet = v.InferOutput<typeof VideoCategorySnippetSchema>

export const VideoCategorySchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the video category.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'youtube#videoCategory'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategory".',
      ),
    ),
    snippet: v.optional(
      v.pipe(
        VideoCategorySnippetSchema,
        v.description(
          'The snippet object contains basic details about the video category, including its title.',
        ),
      ),
    ),
  }),
  v.description(
    'A *videoCategory* resource identifies a category that has been or could be associated with uploaded videos.',
  ),
)

export type VideoCategory = v.InferOutput<typeof VideoCategorySchema>

export const VideoCategoryListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(VideoCategorySchema),
      v.description(
        'A list of video categories that can be associated with YouTube videos. In this map, the video category ID is the map key, and its value is the corresponding videoCategory resource.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#videoCategoryListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategoryListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type VideoCategoryListResponse = v.InferOutput<typeof VideoCategoryListResponseSchema>

export const VideoRatingSchema = v.pipe(
  v.partial(
    v.object({
      rating: v.pipe(v.picklist(['none', 'like', 'dislike']), v.description('Rating of a video.')),
      videoId: v.pipe(
        v.string(),
        v.description('The ID that YouTube uses to uniquely identify the video.'),
      ),
    }),
  ),
  v.description('Basic details about rating of a video.'),
)

export type VideoRating = v.InferOutput<typeof VideoRatingSchema>

export const VideoGetRatingResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(VideoRatingSchema),
      v.description('A list of ratings that match the request criteria.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#videoGetRatingResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#videoGetRatingResponse".',
    ),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type VideoGetRatingResponse = v.InferOutput<typeof VideoGetRatingResponseSchema>

export const VideoListResponseSchema = v.object({
  etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description('Serialized EventId of the request which produced this response.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  items: v.optional(v.array(VideoSchema)),
  kind: v.pipe(
    v.optional(v.string(), 'youtube#videoListResponse'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "youtube#videoListResponse".',
    ),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
      ),
    ),
  ),
  pageInfo: v.optional(v.pipe(PageInfoSchema, v.description('General pagination information.'))),
  prevPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
      ),
    ),
  ),
  tokenPagination: v.optional(v.pipe(TokenPaginationSchema, v.metadata({ deprecated: true }))),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('The visitorId identifies the visitor.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type VideoListResponse = v.InferOutput<typeof VideoListResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: AbuseReportSchema,
  response: AbuseReportSchema,
})

export const getYoutubeV3ActivitiesHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    channelId: v.optional(v.string()),
    home: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    mine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    pageToken: v.optional(v.string()),
    publishedAfter: v.optional(v.string()),
    publishedBefore: v.optional(v.string()),
    regionCode: v.optional(v.string()),
  }),
  response: ActivityListResponseSchema,
})

export const getYoutubeV3CaptionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    videoId: v.string(),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    onBehalfOf: v.optional(v.string()),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  response: CaptionListResponseSchema,
})

export const putYoutubeV3CaptionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOf: v.optional(v.string()),
    onBehalfOfContentOwner: v.optional(v.string()),
    sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: CaptionSchema,
})

export const postYoutubeV3CaptionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOf: v.optional(v.string()),
    onBehalfOfContentOwner: v.optional(v.string()),
    sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: CaptionSchema,
})

export const deleteYoutubeV3CaptionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    onBehalfOf: v.optional(v.string()),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
})

export const getYoutubeV3CaptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOf: v.string(),
      onBehalfOfContentOwner: v.string(),
      tfmt: v.string(),
      tlang: v.string(),
    }),
  ),
})

export const postYoutubeV3ChannelBannersInsertHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      channelId: v.string(),
      onBehalfOfContentOwner: v.string(),
      onBehalfOfContentOwnerChannel: v.string(),
    }),
  ),
  response: ChannelBannerResourceSchema,
})

export const getYoutubeV3ChannelSectionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    channelId: v.optional(v.string()),
    hl: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    mine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  response: ChannelSectionListResponseSchema,
})

export const putYoutubeV3ChannelSectionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  json: ChannelSectionSchema,
  response: ChannelSectionSchema,
})

export const postYoutubeV3ChannelSectionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
  json: ChannelSectionSchema,
  response: ChannelSectionSchema,
})

export const deleteYoutubeV3ChannelSectionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
})

export const getYoutubeV3ChannelsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    categoryId: v.optional(v.string()),
    forHandle: v.optional(v.string()),
    forUsername: v.optional(v.string()),
    hl: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    managedByMe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    mine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mySubscribers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    pageToken: v.optional(v.string()),
  }),
  response: ChannelListResponseSchema,
})

export const putYoutubeV3ChannelsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getYoutubeV3CommentThreadsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    allThreadsRelatedToChannelId: v.optional(v.string()),
    channelId: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    moderationStatus: v.optional(
      v.picklist(['published', 'heldForReview', 'likelySpam', 'rejected']),
    ),
    order: v.optional(v.picklist(['orderUnspecified', 'time', 'relevance'])),
    pageToken: v.optional(v.string()),
    searchTerms: v.optional(v.string()),
    textFormat: v.optional(v.picklist(['textFormatUnspecified', 'html', 'plainText'])),
    videoId: v.optional(v.string()),
  }),
  response: CommentThreadListResponseSchema,
})

export const putYoutubeV3CommentThreadsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      part: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: CommentThreadSchema,
  response: CommentThreadSchema,
})

export const postYoutubeV3CommentThreadsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: CommentThreadSchema,
  response: CommentThreadSchema,
})

export const getYoutubeV3CommentsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    pageToken: v.optional(v.string()),
    parentId: v.optional(v.string()),
    textFormat: v.optional(v.picklist(['textFormatUnspecified', 'html', 'plainText'])),
  }),
  response: CommentListResponseSchema,
})

export const putYoutubeV3CommentsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: CommentSchema,
  response: CommentSchema,
})

export const postYoutubeV3CommentsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: CommentSchema,
  response: CommentSchema,
})

export const deleteYoutubeV3CommentsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
})

export const postYoutubeV3CommentsMarkAsSpamHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const postYoutubeV3CommentsSetModerationStatusHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    moderationStatus: v.picklist(['published', 'heldForReview', 'likelySpam', 'rejected']),
    banAuthor: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getYoutubeV3I18nLanguagesHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    hl: v.optional(v.string()),
  }),
  response: I18nLanguageListResponseSchema,
})

export const getYoutubeV3I18nRegionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    hl: v.optional(v.string()),
  }),
  response: I18nRegionListResponseSchema,
})

export const getYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    broadcastStatus: v.optional(
      v.picklist(['broadcastStatusFilterUnspecified', 'all', 'active', 'upcoming', 'completed']),
    ),
    broadcastType: v.optional(
      v.picklist(['broadcastTypeFilterUnspecified', 'all', 'event', 'persistent']),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    mine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
    pageToken: v.optional(v.string()),
  }),
  response: LiveBroadcastListResponseSchema,
})

export const putYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
  json: LiveBroadcastSchema,
  response: LiveBroadcastSchema,
})

export const postYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
  json: LiveBroadcastSchema,
  response: LiveBroadcastSchema,
})

export const deleteYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
})

export const postYoutubeV3LiveBroadcastsBindHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
    streamId: v.optional(v.string()),
  }),
  response: LiveBroadcastSchema,
})

export const postYoutubeV3LiveBroadcastsCuepointHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      id: v.string(),
      onBehalfOfContentOwner: v.string(),
      onBehalfOfContentOwnerChannel: v.string(),
      part: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: CuepointSchema,
  response: CuepointSchema,
})

export const postYoutubeV3LiveBroadcastsTransitionHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    broadcastStatus: v.picklist(['statusUnspecified', 'testing', 'live', 'complete']),
    id: v.string(),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
  response: LiveBroadcastSchema,
})

export const postYoutubeV3LiveChatBansHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: LiveChatBanSchema,
  response: LiveChatBanSchema,
})

export const deleteYoutubeV3LiveChatBansHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
})

export const getYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    liveChatId: v.string(),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    hl: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 200, maximum: 2000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(200),
        v.maxValue(2000),
      ),
    ),
    pageToken: v.optional(v.string()),
    profileImageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 16, maximum: 720 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(16),
        v.maxValue(720),
      ),
    ),
  }),
  response: LiveChatMessageListResponseSchema,
})

export const postYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: LiveChatMessageSchema,
  response: LiveChatMessageSchema,
})

export const deleteYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
})

export const getYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    liveChatId: v.string(),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: LiveChatModeratorListResponseSchema,
})

export const postYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: LiveChatModeratorSchema,
  response: LiveChatModeratorSchema,
})

export const deleteYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
})

export const getYoutubeV3LiveStreamsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    mine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
    pageToken: v.optional(v.string()),
  }),
  response: LiveStreamListResponseSchema,
})

export const putYoutubeV3LiveStreamsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
  json: LiveStreamSchema,
  response: LiveStreamSchema,
})

export const postYoutubeV3LiveStreamsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
  json: LiveStreamSchema,
  response: LiveStreamSchema,
})

export const deleteYoutubeV3LiveStreamsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
})

export const getYoutubeV3MembersHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    filterByMemberChannelId: v.optional(v.string()),
    hasAccessToLevel: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
    ),
    mode: v.optional(v.picklist(['listMembersModeUnknown', 'updates', 'all_current'])),
    pageToken: v.optional(v.string()),
  }),
  response: MemberListResponseSchema,
})

export const getYoutubeV3MembershipsLevelsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: MembershipsLevelListResponseSchema,
})

export const getYoutubeV3PlaylistImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
      onBehalfOfContentOwner: v.string(),
      onBehalfOfContentOwnerChannel: v.string(),
      pageToken: v.string(),
      parent: v.string(),
      part: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PlaylistImageListResponseSchema,
})

export const putYoutubeV3PlaylistImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOfContentOwner: v.string(),
      part: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PlaylistImageSchema,
  response: PlaylistImageSchema,
})

export const postYoutubeV3PlaylistImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOfContentOwner: v.string(),
      onBehalfOfContentOwnerChannel: v.string(),
      part: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PlaylistImageSchema,
})

export const deleteYoutubeV3PlaylistImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      id: v.string(),
      onBehalfOfContentOwner: v.string(),
    }),
  ),
})

export const getYoutubeV3PlaylistItemsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    pageToken: v.optional(v.string()),
    playlistId: v.optional(v.string()),
    videoId: v.optional(v.string()),
  }),
  response: PlaylistItemListResponseSchema,
})

export const putYoutubeV3PlaylistItemsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  json: PlaylistItemSchema,
  response: PlaylistItemSchema,
})

export const postYoutubeV3PlaylistItemsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  json: PlaylistItemSchema,
  response: PlaylistItemSchema,
})

export const deleteYoutubeV3PlaylistItemsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
})

export const getYoutubeV3PlaylistsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    channelId: v.optional(v.string()),
    hl: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    mine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
    pageToken: v.optional(v.string()),
  }),
  response: PlaylistListResponseSchema,
})

export const putYoutubeV3PlaylistsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  json: PlaylistSchema,
  response: PlaylistSchema,
})

export const postYoutubeV3PlaylistsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
  }),
  json: PlaylistSchema,
  response: PlaylistSchema,
})

export const deleteYoutubeV3PlaylistsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
})

export const getYoutubeV3SearchHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    channelId: v.optional(v.string()),
    channelType: v.optional(v.picklist(['channelTypeUnspecified', 'any', 'show'])),
    eventType: v.optional(v.picklist(['none', 'upcoming', 'live', 'completed'])),
    forContentOwner: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    forDeveloper: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    forMine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    location: v.optional(v.string()),
    locationRadius: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    order: v.optional(
      v.picklist([
        'searchSortUnspecified',
        'date',
        'rating',
        'viewCount',
        'relevance',
        'title',
        'videoCount',
      ]),
    ),
    pageToken: v.optional(v.string()),
    publishedAfter: v.optional(v.string()),
    publishedBefore: v.optional(v.string()),
    q: v.optional(v.string()),
    regionCode: v.optional(v.string()),
    relevanceLanguage: v.optional(v.string()),
    safeSearch: v.optional(
      v.picklist(['safeSearchSettingUnspecified', 'none', 'moderate', 'strict']),
    ),
    topicId: v.optional(v.string()),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    videoCaption: v.optional(
      v.picklist(['videoCaptionUnspecified', 'any', 'closedCaption', 'none']),
    ),
    videoCategoryId: v.optional(v.string()),
    videoDefinition: v.optional(v.picklist(['any', 'standard', 'high'])),
    videoDimension: v.optional(v.picklist(['any', '2d', '3d'])),
    videoDuration: v.optional(
      v.picklist(['videoDurationUnspecified', 'any', 'short', 'medium', 'long']),
    ),
    videoEmbeddable: v.optional(v.picklist(['videoEmbeddableUnspecified', 'any', 'true'])),
    videoLicense: v.optional(v.picklist(['any', 'youtube', 'creativeCommon'])),
    videoPaidProductPlacement: v.optional(
      v.picklist(['videoPaidProductPlacementUnspecified', 'any', 'true']),
    ),
    videoSyndicated: v.optional(v.picklist(['videoSyndicatedUnspecified', 'any', 'true'])),
    videoType: v.optional(v.picklist(['videoTypeUnspecified', 'any', 'movie', 'episode'])),
  }),
  response: SearchListResponseSchema,
})

export const getYoutubeV3SubscriptionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    channelId: v.optional(v.string()),
    forChannelId: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50),
      ),
    ),
    mine: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    myRecentSubscribers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mySubscribers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
    order: v.optional(
      v.picklist(['subscriptionOrderUnspecified', 'relevance', 'unread', 'alphabetical']),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: SubscriptionListResponseSchema,
})

export const postYoutubeV3SubscriptionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const deleteYoutubeV3SubscriptionsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
  }),
})

export const getYoutubeV3SuperChatEventsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    hl: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: SuperChatEventListResponseSchema,
})

export const postYoutubeV3TestsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    externalChannelId: v.optional(v.string()),
  }),
  json: TestItemSchema,
  response: TestItemSchema,
})

export const getYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    externalChannelId: v.optional(v.string()),
    linkingToken: v.optional(v.string()),
    type: v.optional(v.picklist(['linkUnspecified', 'channelToStoreLink'])),
  }),
  response: ThirdPartyLinkListResponseSchema,
})

export const putYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    externalChannelId: v.optional(v.string()),
  }),
  json: ThirdPartyLinkSchema,
  response: ThirdPartyLinkSchema,
})

export const postYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    externalChannelId: v.optional(v.string()),
  }),
  json: ThirdPartyLinkSchema,
  response: ThirdPartyLinkSchema,
})

export const deleteYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    linkingToken: v.string(),
    type: v.picklist(['linkUnspecified', 'channelToStoreLink']),
    externalChannelId: v.optional(v.string()),
    part: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const postYoutubeV3ThumbnailsSetHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    videoId: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  response: ThumbnailSetResponseSchema,
})

export const getYoutubeV3VideoAbuseReportReasonsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    hl: v.optional(v.string()),
  }),
  response: VideoAbuseReportReasonListResponseSchema,
})

export const getYoutubeV3VideoCategoriesHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    hl: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    regionCode: v.optional(v.string()),
  }),
  response: VideoCategoryListResponseSchema,
})

export const getYoutubeV3VideosHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    chart: v.optional(v.picklist(['chartUnspecified', 'mostPopular'])),
    hl: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    locale: v.optional(v.string()),
    maxHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 72, maximum: 8192 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(72),
        v.maxValue(8192),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    ),
    maxWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 72, maximum: 8192 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(72),
        v.maxValue(8192),
      ),
    ),
    myRating: v.optional(v.picklist(['none', 'like', 'dislike'])),
    onBehalfOfContentOwner: v.optional(v.string()),
    pageToken: v.optional(v.string()),
    regionCode: v.optional(v.string()),
    videoCategoryId: v.optional(v.string()),
  }),
  response: VideoListResponseSchema,
})

export const putYoutubeV3VideosHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  json: VideoSchema,
  response: VideoSchema,
})

export const postYoutubeV3VideosHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    part: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    autoLevels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    notifySubscribers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
    onBehalfOfContentOwnerChannel: v.optional(v.string()),
    stabilize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: VideoSchema,
})

export const deleteYoutubeV3VideosHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
})

export const getYoutubeV3VideosGetRatingHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
  response: VideoGetRatingResponseSchema,
})

export const postYoutubeV3VideosRateHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    id: v.string(),
    rating: v.picklist(['none', 'like', 'dislike']),
  }),
})

export const postYoutubeV3VideosReportAbuseHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOfContentOwner: v.string(),
    }),
  ),
  json: VideoAbuseReportSchema,
})

export const postYoutubeV3WatermarksSetHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    channelId: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
})

export const postYoutubeV3WatermarksUnsetHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    channelId: v.string(),
    onBehalfOfContentOwner: v.optional(v.string()),
  }),
})
