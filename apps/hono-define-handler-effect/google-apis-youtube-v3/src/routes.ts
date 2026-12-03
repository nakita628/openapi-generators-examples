import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AbuseTypeSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) })

export type AbuseType = Schema.Schema.Type<typeof AbuseTypeSchema>

export const EntitySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  typeId: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const RelatedEntitySchema = Schema.Struct({ entity: Schema.optionalKey(EntitySchema) })

export type RelatedEntity = Schema.Schema.Type<typeof RelatedEntitySchema>

export const AbuseReportSchema = Schema.Struct({
  abuseTypes: Schema.optionalKey(Schema.Array(AbuseTypeSchema)),
  description: Schema.optionalKey(Schema.String),
  relatedEntities: Schema.optionalKey(Schema.Array(RelatedEntitySchema)),
  subject: Schema.optionalKey(EntitySchema),
})

export type AbuseReport = Schema.Schema.Type<typeof AbuseReportSchema>

export const AccessPolicySchema = Schema.Struct({
  allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The value of allowed indicates whether the access to the policy is allowed or denied by default.',
    }),
  ),
  exception: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of region codes that identify countries where the default policy do not apply.',
    }),
  ),
}).annotate({ description: 'Rights management policy for YouTube resources.' })

export type AccessPolicy = Schema.Schema.Type<typeof AccessPolicySchema>

export const ResourceIdSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the API resource.' }),
  ),
  playlistId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.',
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.',
    }),
  ),
}).annotate({
  description: 'A resource id is a generic reference that points to another YouTube resource.',
})

export type ResourceId = Schema.Schema.Type<typeof ResourceIdSchema>

export const ActivityContentDetailsBulletinSchema = Schema.Struct({
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object contains information that identifies the resource associated with a bulletin post. @mutable youtube.activities.insert',
    }),
  ),
}).annotate({ description: 'Details about a channel bulletin post.' })

export type ActivityContentDetailsBulletin = Schema.Schema.Type<
  typeof ActivityContentDetailsBulletinSchema
>

export const ActivityContentDetailsChannelItemSchema = Schema.Struct({
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object contains information that identifies the resource that was added to the channel.',
    }),
  ),
}).annotate({ description: 'Details about a resource which was added to a channel.' })

export type ActivityContentDetailsChannelItem = Schema.Schema.Type<
  typeof ActivityContentDetailsChannelItemSchema
>

export const ActivityContentDetailsCommentSchema = Schema.Struct({
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object contains information that identifies the resource associated with the comment.',
    }),
  ),
}).annotate({ description: 'Information about a resource that received a comment.' })

export type ActivityContentDetailsComment = Schema.Schema.Type<
  typeof ActivityContentDetailsCommentSchema
>

export const ActivityContentDetailsFavoriteSchema = Schema.Struct({
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object contains information that identifies the resource that was marked as a favorite.',
    }),
  ),
}).annotate({ description: 'Information about a video that was marked as a favorite video.' })

export type ActivityContentDetailsFavorite = Schema.Schema.Type<
  typeof ActivityContentDetailsFavoriteSchema
>

export const ActivityContentDetailsLikeSchema = Schema.Struct({
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The resourceId object contains information that identifies the rated resource.',
    }),
  ),
}).annotate({ description: 'Information about a resource that received a positive (like) rating.' })

export type ActivityContentDetailsLike = Schema.Schema.Type<typeof ActivityContentDetailsLikeSchema>

export const ActivityContentDetailsPlaylistItemSchema = Schema.Struct({
  playlistId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value that YouTube uses to uniquely identify the playlist.',
    }),
  ),
  playlistItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the item within the playlist.' }),
  ),
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object contains information about the resource that was added to the playlist.',
    }),
  ),
}).annotate({ description: 'Information about a new playlist item.' })

export type ActivityContentDetailsPlaylistItem = Schema.Schema.Type<
  typeof ActivityContentDetailsPlaylistItemSchema
>

export const ActivityContentDetailsPromotedItemSchema = Schema.Struct({
  adTag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL the client should fetch to request a promoted item.',
    }),
  ),
  clickTrackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL the client should ping to indicate that the user clicked through on this promoted item.',
    }),
  ),
  creativeViewUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL the client should ping to indicate that the user was shown this promoted item.',
    }),
  ),
  ctaType: Schema.optionalKey(
    Schema.Literals(['ctaTypeUnspecified', 'visitAdvertiserSite']).annotate({
      description:
        'The type of call-to-action, a message to the user indicating action that can be taken.',
    }),
  ),
  customCtaButtonText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The custom call-to-action button text. If specified, it will override the default button text for the cta_type.',
    }),
  ),
  descriptionText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text description to accompany the promoted item.' }),
  ),
  destinationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL the client should direct the user to, if the user chooses to visit the advertiser's website.",
    }),
  ),
  forecastingUrl: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of forecasting URLs. The client should ping all of these URLs when a promoted item is not available, to indicate that a promoted item could have been shown.',
    }),
  ),
  impressionUrl: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of impression URLs. The client should ping all of these URLs to indicate that the user was shown this promoted item.',
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the promoted video.',
    }),
  ),
}).annotate({ description: 'Details about a resource which is being promoted.' })

export type ActivityContentDetailsPromotedItem = Schema.Schema.Type<
  typeof ActivityContentDetailsPromotedItemSchema
>

export const ActivityContentDetailsRecommendationSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals(['reasonUnspecified', 'videoFavorited', 'videoLiked', 'videoWatched']).annotate(
      { description: 'The reason that the resource is recommended to the user.' },
    ),
  ),
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object contains information that identifies the recommended resource.',
    }),
  ),
  seedResourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The seedResourceId object contains information about the resource that caused the recommendation.',
    }),
  ),
}).annotate({ description: 'Information that identifies the recommended resource.' })

export type ActivityContentDetailsRecommendation = Schema.Schema.Type<
  typeof ActivityContentDetailsRecommendationSchema
>

export const ActivityContentDetailsSocialSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.String.annotate({ description: 'The author of the social network post.' }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "An image of the post's author." }),
  ),
  referenceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the social network post.' }),
  ),
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object encapsulates information that identifies the resource associated with a social network post.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['unspecified', 'googlePlus', 'facebook', 'twitter']).annotate({
      description: 'The name of the social network.',
    }),
  ),
}).annotate({ description: 'Details about a social network post.' })

export type ActivityContentDetailsSocial = Schema.Schema.Type<
  typeof ActivityContentDetailsSocialSchema
>

export const ActivityContentDetailsSubscriptionSchema = Schema.Struct({
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The resourceId object contains information that identifies the resource that the user subscribed to.',
    }),
  ),
}).annotate({ description: 'Information about a channel that a user subscribed to.' })

export type ActivityContentDetailsSubscription = Schema.Schema.Type<
  typeof ActivityContentDetailsSubscriptionSchema
>

export const ActivityContentDetailsUploadSchema = Schema.Struct({
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the uploaded video.',
    }),
  ),
}).annotate({ description: 'Information about the uploaded video.' })

export type ActivityContentDetailsUpload = Schema.Schema.Type<
  typeof ActivityContentDetailsUploadSchema
>

export const ActivityContentDetailsSchema = Schema.Struct({
  bulletin: Schema.optionalKey(
    ActivityContentDetailsBulletinSchema.annotate({
      description:
        'The bulletin object contains details about a channel bulletin post. This object is only present if the snippet.type is bulletin.',
    }),
  ),
  channelItem: Schema.optionalKey(
    ActivityContentDetailsChannelItemSchema.annotate({
      description:
        'The channelItem object contains details about a resource which was added to a channel. This property is only present if the snippet.type is channelItem.',
    }),
  ),
  comment: Schema.optionalKey(
    ActivityContentDetailsCommentSchema.annotate({
      description:
        'The comment object contains information about a resource that received a comment. This property is only present if the snippet.type is comment.',
    }),
  ),
  favorite: Schema.optionalKey(
    ActivityContentDetailsFavoriteSchema.annotate({
      description:
        'The favorite object contains information about a video that was marked as a favorite video. This property is only present if the snippet.type is favorite.',
    }),
  ),
  like: Schema.optionalKey(
    ActivityContentDetailsLikeSchema.annotate({
      description:
        'The like object contains information about a resource that received a positive (like) rating. This property is only present if the snippet.type is like.',
    }),
  ),
  playlistItem: Schema.optionalKey(
    ActivityContentDetailsPlaylistItemSchema.annotate({
      description:
        'The playlistItem object contains information about a new playlist item. This property is only present if the snippet.type is playlistItem.',
    }),
  ),
  promotedItem: Schema.optionalKey(
    ActivityContentDetailsPromotedItemSchema.annotate({
      description:
        'The promotedItem object contains details about a resource which is being promoted. This property is only present if the snippet.type is promotedItem.',
    }),
  ),
  recommendation: Schema.optionalKey(
    ActivityContentDetailsRecommendationSchema.annotate({
      description:
        'The recommendation object contains information about a recommended resource. This property is only present if the snippet.type is recommendation.',
    }),
  ),
  social: Schema.optionalKey(
    ActivityContentDetailsSocialSchema.annotate({
      description:
        'The social object contains details about a social network post. This property is only present if the snippet.type is social.',
    }),
  ),
  subscription: Schema.optionalKey(
    ActivityContentDetailsSubscriptionSchema.annotate({
      description:
        'The subscription object contains information about a channel that a user subscribed to. This property is only present if the snippet.type is subscription.',
    }),
  ),
  upload: Schema.optionalKey(
    ActivityContentDetailsUploadSchema.annotate({
      description:
        'The upload object contains information about the uploaded video. This property is only present if the snippet.type is upload.',
    }),
  ),
}).annotate({
  description:
    'Details about the content of an activity: the video that was shared, the channel that was subscribed to, etc.',
})

export type ActivityContentDetails = Schema.Schema.Type<typeof ActivityContentDetailsSchema>

export const ThumbnailSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: '(Optional) Height of the thumbnail image.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: "The thumbnail image's URL." })),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: '(Optional) Width of the thumbnail image.',
    }),
  ),
}).annotate({ description: 'A thumbnail is an image representing a YouTube resource.' })

export type Thumbnail = Schema.Schema.Type<typeof ThumbnailSchema>

export const ThumbnailDetailsSchema = Schema.Struct({
  high: Schema.optionalKey(
    ThumbnailSchema.annotate({ description: 'The high quality image for this resource.' }),
  ),
  maxres: Schema.optionalKey(
    ThumbnailSchema.annotate({
      description: 'The maximum resolution quality image for this resource.',
    }),
  ),
  medium: Schema.optionalKey(
    ThumbnailSchema.annotate({ description: 'The medium quality image for this resource.' }),
  ),
  standard: Schema.optionalKey(
    ThumbnailSchema.annotate({ description: 'The standard quality image for this resource.' }),
  ),
}).annotate({ description: 'Internal representation of thumbnails for a YouTube resource.' })

export type ThumbnailDetails = Schema.Schema.Type<typeof ThumbnailDetailsSchema>

export const ActivitySnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the channel associated with the activity.',
    }),
  ),
  channelTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel title for the channel responsible for this activity',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the resource primarily associated with the activity. @mutable youtube.activities.insert',
    }),
  ),
  groupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The group ID associated with the activity. A group ID identifies user events that are associated with the same user and resource. For example, if a user rates a video and marks the same video as a favorite, the entries for those events would have the same group ID in the user's activity feed. In your user interface, you can avoid repetition by grouping events with the same groupId value.",
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the video was uploaded.' }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the resource that is primarily associated with the activity. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the resource primarily associated with the activity.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of activity that the resource describes.' }),
  ),
}).annotate({
  description:
    'Basic details about an activity, including title, description, thumbnails, activity type and group. Next ID: 12',
})

export type ActivitySnippet = Schema.Schema.Type<typeof ActivitySnippetSchema>

export const ActivitySchema = Schema.Struct({
  contentDetails: Schema.optionalKey(
    ActivityContentDetailsSchema.annotate({
      description:
        "The contentDetails object contains information about the content associated with the activity. For example, if the snippet.type value is videoRated, then the contentDetails object's content identifies the rated video.",
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the activity.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('youtube#activity'))).annotate(
    {
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#activity".',
    },
  ),
  snippet: Schema.optionalKey(
    ActivitySnippetSchema.annotate({
      description:
        "The snippet object contains basic details about the activity, including the activity's type and group ID.",
    }),
  ),
}).annotate({
  description:
    'An *activity* resource contains information about an action that a particular channel, or user, has taken on YouTube.The actions reported in activity feeds include rating a video, sharing a video, marking a video as a favorite, commenting on a video, uploading a video, and so forth. Each activity resource identifies the type of action, the channel associated with the action, and the resource(s) associated with the action, such as the video that was rated or uploaded.',
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const PageInfoSchema = Schema.Struct({
  resultsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of results included in the API response.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of results in the result set.',
    }),
  ),
}).annotate({
  description:
    'Paging details for lists of resources, including total number of items available and number of resources returned in a single page.',
})

export type PageInfo = Schema.Schema.Type<typeof PageInfoSchema>

export const TokenPaginationSchema = Schema.Struct({}).annotate({
  description: 'Stub token pagination template to suppress results.',
})

export type TokenPagination = Schema.Schema.Type<typeof TokenPaginationSchema>

export const ActivityListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(Schema.Array(ActivitySchema)),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#activityListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#activityListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type ActivityListResponse = Schema.Schema.Type<typeof ActivityListResponseSchema>

export const CaptionSnippetSchema = Schema.Struct({
  audioTrackType: Schema.optionalKey(
    Schema.Literals(['unknown', 'primary', 'commentary', 'descriptive']).annotate({
      description: 'The type of audio track associated with the caption track.',
    }),
  ),
  failureReason: Schema.optionalKey(
    Schema.Literals(['unknownFormat', 'unsupportedFormat', 'processingFailed']).annotate({
      description:
        "The reason that YouTube failed to process the caption track. This property is only present if the state property's value is failed.",
    }),
  ),
  isAutoSynced: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether YouTube synchronized the caption track to the audio track in the video. The value will be true if a sync was explicitly requested when the caption track was uploaded. For example, when calling the captions.insert or captions.update methods, you can set the sync parameter to true to instruct YouTube to sync the uploaded track to the video. If the value is false, YouTube uses the time codes in the uploaded caption track to determine when to display captions.',
    }),
  ),
  isCC: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is false.',
    }),
  ),
  isDraft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the caption track is a draft. If the value is true, then the track is not publicly visible. The default value is false. @mutable youtube.captions.insert youtube.captions.update',
    }),
  ),
  isEasyReader: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is false.',
    }),
  ),
  isLarge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the caption track uses large text for the vision-impaired. The default value is false.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of the caption track. The property value is a BCP-47 language tag.',
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the caption track was last updated.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the caption track. The name is intended to be visible to the user as an option during playback.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['serving', 'syncing', 'failed']).annotate({
      description: "The caption track's status.",
    }),
  ),
  trackKind: Schema.optionalKey(
    Schema.Literals(['standard', 'ASR', 'forced']).annotate({
      description: "The caption track's type.",
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the video associated with the caption track. @mutable youtube.captions.insert',
    }),
  ),
}).annotate({ description: 'Basic details about a caption track, such as its language and name.' })

export type CaptionSnippet = Schema.Schema.Type<typeof CaptionSnippetSchema>

export const CaptionSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the caption track.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('youtube#caption'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#caption".',
  }),
  snippet: Schema.optionalKey(
    CaptionSnippetSchema.annotate({
      description: 'The snippet object contains basic details about the caption.',
    }),
  ),
}).annotate({
  description:
    'A *caption* resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.',
})

export type Caption = Schema.Schema.Type<typeof CaptionSchema>

export const CaptionListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(CaptionSchema).annotate({
      description: 'A list of captions that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#captionListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#captionListResponse".',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type CaptionListResponse = Schema.Schema.Type<typeof CaptionListResponseSchema>

export const IngestionInfoSchema = Schema.Struct({
  backupIngestionAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The backup ingestion URL that you should use to stream video to YouTube. You have the option of simultaneously streaming the content that you are sending to the ingestionAddress to this URL.',
    }),
  ),
  ingestionAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The primary ingestion URL that you should use to stream video to YouTube. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or you may need to concatenate them in the following format: *STREAM_URL/STREAM_NAME* ',
    }),
  ),
  rtmpsBackupIngestionAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This ingestion url may be used instead of backupIngestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
    }),
  ),
  rtmpsIngestionAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This ingestion url may be used instead of ingestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
    }),
  ),
  streamName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stream name that YouTube assigns to the video stream.',
    }),
  ),
}).annotate({
  description: 'Describes information necessary for ingesting an RTMP, HTTP, or SRT stream.',
})

export type IngestionInfo = Schema.Schema.Type<typeof IngestionInfoSchema>

export const CdnSettingsSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The format of the video stream that you are sending to Youtube. ',
      jsonSchemaDeprecated: true,
    }),
  ),
  frameRate: Schema.optionalKey(
    Schema.Literals(['30fps', '60fps', 'variable']).annotate({
      description: 'The frame rate of the inbound video data.',
    }),
  ),
  ingestionInfo: Schema.optionalKey(
    IngestionInfoSchema.annotate({
      description:
        'The ingestionInfo object contains information that YouTube provides that you need to transmit your RTMP or HTTP stream to YouTube.',
    }),
  ),
  ingestionType: Schema.optionalKey(
    Schema.Literals(['rtmp', 'dash', 'webrtc', 'hls']).annotate({
      description: ' The method or protocol used to transmit the video stream.',
    }),
  ),
  resolution: Schema.optionalKey(
    Schema.Literals([
      '240p',
      '360p',
      '480p',
      '720p',
      '1080p',
      '1440p',
      '2160p',
      'variable',
    ]).annotate({ description: 'The resolution of the inbound video data.' }),
  ),
}).annotate({ description: 'Brief description of the live stream cdn settings.' })

export type CdnSettings = Schema.Schema.Type<typeof CdnSettingsSchema>

export const ChannelAuditDetailsSchema = Schema.Struct({
  communityGuidelinesGoodStanding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the channel respects the community guidelines.',
    }),
  ),
  contentIdClaimsGoodStanding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the channel has any unresolved claims.',
    }),
  ),
  copyrightStrikesGoodStanding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the channel has any copyright strikes.',
    }),
  ),
}).annotate({
  description:
    'The auditDetails object encapsulates channel data that is relevant for YouTube Partners during the audit process.',
})

export type ChannelAuditDetails = Schema.Schema.Type<typeof ChannelAuditDetailsSchema>

export const ChannelSettingsSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the channel.' }),
  ),
  defaultLanguage: Schema.optionalKey(Schema.String),
  defaultTab: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Which content tab users should see when viewing the channel.',
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies the channel description.' }),
  ),
  featuredChannelsTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title for the featured channels tab.',
      jsonSchemaDeprecated: true,
    }),
  ),
  featuredChannelsUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of featured channels.',
      jsonSchemaDeprecated: true,
    }),
  ),
  keywords: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Lists keywords associated with the channel, comma-separated.',
    }),
  ),
  moderateComments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.',
    }),
  ),
  profileColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A prominent color that can be rendered on this channel page.',
      jsonSchemaDeprecated: true,
    }),
  ),
  showBrowseView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the tab to browse the videos should be displayed.',
      jsonSchemaDeprecated: true,
    }),
  ),
  showRelatedChannels: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether related channels should be proposed.',
      jsonSchemaDeprecated: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies the channel title.' }),
  ),
  trackingAnalyticsAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID for a Google Analytics account to track and measure traffic to the channels.',
    }),
  ),
  unsubscribedTrailer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The trailer of the channel, for users that are not subscribers.',
    }),
  ),
}).annotate({ description: 'Branding properties for the channel view.' })

export type ChannelSettings = Schema.Schema.Type<typeof ChannelSettingsSchema>

export const PropertyValueSchema = Schema.Struct({
  property: Schema.optionalKey(Schema.String.annotate({ description: 'A property.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: "The property's value." })),
}).annotate({ description: 'A pair Property / Value.' })

export type PropertyValue = Schema.Schema.Type<typeof PropertyValueSchema>

export const LanguageTagSchema = Schema.Struct({ value: Schema.optionalKey(Schema.String) })

export type LanguageTag = Schema.Schema.Type<typeof LanguageTagSchema>

export const LocalizedStringSchema = Schema.Struct({
  language: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type LocalizedString = Schema.Schema.Type<typeof LocalizedStringSchema>

export const LocalizedPropertySchema = Schema.Struct({
  defaultLanguage: Schema.optionalKey(
    LanguageTagSchema.annotate({ description: 'The language of the default property.' }),
  ),
  localized: Schema.optionalKey(Schema.Array(LocalizedStringSchema)),
})

export type LocalizedProperty = Schema.Schema.Type<typeof LocalizedPropertySchema>

export const ImageSettingsSchema = Schema.Struct({
  backgroundImageUrl: Schema.optionalKey(
    LocalizedPropertySchema.annotate({
      description:
        'The URL for the background image shown on the video watch page. The image should be 1200px by 615px, with a maximum file size of 128k.',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerExternalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is generated when a ChannelBanner.Insert request has succeeded for the given channel.',
    }),
  ),
  bannerImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Desktop size (1060x175).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerMobileExtraHdImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Mobile size high resolution (1440x395).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerMobileHdImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Mobile size high resolution (1280x360).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerMobileImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Mobile size (640x175).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerMobileLowImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Mobile size low resolution (320x88).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerMobileMediumHdImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Mobile size medium/high resolution (960x263).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTabletExtraHdImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Tablet size extra high resolution (2560x424).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTabletHdImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Tablet size high resolution (2276x377).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTabletImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Tablet size (1707x283).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTabletLowImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. Tablet size low resolution (1138x188).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTvHighImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. TV size high resolution (1920x1080).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTvImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. TV size extra high resolution (2120x1192).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTvLowImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. TV size low resolution (854x480).',
      jsonSchemaDeprecated: true,
    }),
  ),
  bannerTvMediumImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Banner image. TV size medium resolution (1280x720).',
      jsonSchemaDeprecated: true,
    }),
  ),
  largeBrandedBannerImageImapScript: Schema.optionalKey(
    LocalizedPropertySchema.annotate({
      description: 'The image map script for the large banner image.',
      jsonSchemaDeprecated: true,
    }),
  ),
  largeBrandedBannerImageUrl: Schema.optionalKey(
    LocalizedPropertySchema.annotate({
      description:
        'The URL for the 854px by 70px image that appears below the video player in the expanded video view of the video watch page.',
      jsonSchemaDeprecated: true,
    }),
  ),
  smallBrandedBannerImageImapScript: Schema.optionalKey(
    LocalizedPropertySchema.annotate({
      description: 'The image map script for the small banner image.',
      jsonSchemaDeprecated: true,
    }),
  ),
  smallBrandedBannerImageUrl: Schema.optionalKey(
    LocalizedPropertySchema.annotate({
      description:
        'The URL for the 640px by 70px banner image that appears below the video player in the default view of the video watch page. The URL for the image that appears above the top-left corner of the video player. This is a 25-pixel-high image with a flexible width that cannot exceed 170 pixels.',
      jsonSchemaDeprecated: true,
    }),
  ),
  trackingImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.',
      jsonSchemaDeprecated: true,
    }),
  ),
  watchIconImageUrl: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
}).annotate({ description: 'Branding properties for images associated with the channel.' })

export type ImageSettings = Schema.Schema.Type<typeof ImageSettingsSchema>

export const WatchSettingsSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description: "The text color for the video watch page's branded area.",
    }),
  ),
  featuredPlaylistId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID that uniquely identifies a playlist that displays next to the video player.',
    }),
  ),
  textColor: Schema.optionalKey(
    Schema.String.annotate({
      description: "The background color for the video watch page's branded area.",
    }),
  ),
}).annotate({ description: 'Branding properties for the watch. All deprecated.' })

export type WatchSettings = Schema.Schema.Type<typeof WatchSettingsSchema>

export const ChannelBrandingSettingsSchema = Schema.Struct({
  channel: Schema.optionalKey(
    ChannelSettingsSchema.annotate({ description: 'Branding properties for the channel view.' }),
  ),
  hints: Schema.optionalKey(
    Schema.Array(PropertyValueSchema).annotate({
      description: 'Additional experimental branding properties.',
      jsonSchemaDeprecated: true,
    }),
  ),
  image: Schema.optionalKey(
    ImageSettingsSchema.annotate({ description: 'Branding properties for branding images.' }),
  ),
  watch: Schema.optionalKey(
    WatchSettingsSchema.annotate({
      description: 'Branding properties for the watch page.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'Branding properties of a YouTube channel.' })

export type ChannelBrandingSettings = Schema.Schema.Type<typeof ChannelBrandingSettingsSchema>

export const ChannelContentDetailsSchema = Schema.Struct({
  relatedPlaylists: Schema.optionalKey(
    Schema.Struct({
      favorites: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the playlist that contains the channel"s favorite videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
          jsonSchemaDeprecated: true,
        }),
      ),
      likes: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the playlist that contains the channel"s liked videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
        }),
      ),
      uploads: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the playlist that contains the channel"s uploaded videos. Use the videos.insert method to upload new videos and the videos.delete method to delete previously uploaded videos.',
        }),
      ),
      watchHistory: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the playlist that contains the channel"s watch history. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
          jsonSchemaDeprecated: true,
        }),
      ),
      watchLater: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the playlist that contains the channel"s watch later playlist. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
}).annotate({ description: 'Details about the content of a channel.' })

export type ChannelContentDetails = Schema.Schema.Type<typeof ChannelContentDetailsSchema>

export const ChannelContentOwnerDetailsSchema = Schema.Struct({
  contentOwner: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the content owner linked to the channel.' }),
  ),
  timeLinked: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the channel was linked to the content owner.',
    }),
  ),
}).annotate({
  description:
    'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
})

export type ChannelContentOwnerDetails = Schema.Schema.Type<typeof ChannelContentOwnerDetailsSchema>

export const ChannelConversionPingSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Literals(['subscribe', 'unsubscribe', 'cview']).annotate({
      description: 'Defines the context of the ping.',
    }),
  ),
  conversionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
    }),
  ),
}).annotate({
  description:
    'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
})

export type ChannelConversionPing = Schema.Schema.Type<typeof ChannelConversionPingSchema>

export const ChannelConversionPingsSchema = Schema.Struct({
  pings: Schema.optionalKey(
    Schema.Array(ChannelConversionPingSchema).annotate({
      description:
        'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
    }),
  ),
}).annotate({
  description:
    'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
})

export type ChannelConversionPings = Schema.Schema.Type<typeof ChannelConversionPingsSchema>

export const ChannelLocalizationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The localized strings for channel's description." }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: "The localized strings for channel's title." }),
  ),
}).annotate({ description: 'Channel localization setting' })

export type ChannelLocalization = Schema.Schema.Type<typeof ChannelLocalizationSchema>

export const ChannelSnippetSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the channel.' }),
  ),
  customUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The custom url of the channel.' }),
  ),
  defaultLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The language of the channel's default title and description.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the channel.' }),
  ),
  localized: Schema.optionalKey(
    ChannelLocalizationSchema.annotate({
      description: 'Localized title and description, read-only.',
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the channel was created.' }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail. When displaying thumbnails in your application, make sure that your code uses the image URLs exactly as they are returned in API responses. For example, your application should not use the http domain instead of the https domain in a URL returned in an API response. Beginning in July 2018, channel thumbnail URLs will only be available in the https domain, which is how the URLs appear in API responses. After that time, you might see broken images in your application if it tries to load YouTube images from the http domain. Thumbnail images might be empty for newly created channels and might take up to one day to populate.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The channel's title." })),
}).annotate({
  description: 'Basic details about a channel, including title, description and thumbnails.',
})

export type ChannelSnippet = Schema.Schema.Type<typeof ChannelSnippetSchema>

export const ChannelStatisticsSchema = Schema.Struct({
  commentCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of comments for the channel.' }),
  ),
  hiddenSubscriberCount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the number of subscribers is shown for this user.',
    }),
  ),
  subscriberCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of subscribers that the channel has.' }),
  ),
  videoCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of videos uploaded to the channel.' }),
  ),
  viewCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of times the channel has been viewed.' }),
  ),
}).annotate({
  description:
    'Statistics about a channel: number of subscribers, number of videos in the channel, etc.',
})

export type ChannelStatistics = Schema.Schema.Type<typeof ChannelStatisticsSchema>

export const ChannelStatusSchema = Schema.Struct({
  isLinked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, then the user is linked to either a YouTube username or G+ account. Otherwise, the user doesn't have a public YouTube identity.",
    }),
  ),
  longUploadsStatus: Schema.optionalKey(
    Schema.Literals(['longUploadsUnspecified', 'allowed', 'eligible', 'disallowed']).annotate({
      description:
        'The long uploads status of this channel. See https://support.google.com/youtube/answer/71673 for more information.',
    }),
  ),
  madeForKids: Schema.optionalKey(Schema.Boolean),
  privacyStatus: Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private']).annotate({
      description: 'Privacy status of the channel.',
    }),
  ),
  selfDeclaredMadeForKids: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'JSON template for the status part of a channel.' })

export type ChannelStatus = Schema.Schema.Type<typeof ChannelStatusSchema>

export const ChannelTopicDetailsSchema = Schema.Struct({
  topicCategories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of Wikipedia URLs that describe the channel's content.",
    }),
  ),
  topicIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of Freebase topic IDs associated with the channel. You can retrieve information about each topic using the Freebase Topic API.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'Freebase topic information related to the channel.' })

export type ChannelTopicDetails = Schema.Schema.Type<typeof ChannelTopicDetailsSchema>

export const ChannelSchema = Schema.Struct({
  auditDetails: Schema.optionalKey(
    ChannelAuditDetailsSchema.annotate({
      description:
        'The auditionDetails object encapsulates channel data that is relevant for YouTube Partners during the audition process.',
    }),
  ),
  brandingSettings: Schema.optionalKey(
    ChannelBrandingSettingsSchema.annotate({
      description:
        'The brandingSettings object encapsulates information about the branding of the channel.',
    }),
  ),
  contentDetails: Schema.optionalKey(
    ChannelContentDetailsSchema.annotate({
      description:
        "The contentDetails object encapsulates information about the channel's content.",
    }),
  ),
  contentOwnerDetails: Schema.optionalKey(
    ChannelContentOwnerDetailsSchema.annotate({
      description:
        'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
    }),
  ),
  conversionPings: Schema.optionalKey(
    ChannelConversionPingsSchema.annotate({
      description:
        'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
      jsonSchemaDeprecated: true,
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the channel.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('youtube#channel'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
  }),
  localizations: Schema.optionalKey(
    Schema.Record(Schema.String, ChannelLocalizationSchema).annotate({
      description: 'Localizations for different languages',
    }),
  ),
  snippet: Schema.optionalKey(
    ChannelSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.',
    }),
  ),
  statistics: Schema.optionalKey(
    ChannelStatisticsSchema.annotate({
      description: 'The statistics object encapsulates statistics for the channel.',
    }),
  ),
  status: Schema.optionalKey(
    ChannelStatusSchema.annotate({
      description:
        'The status object encapsulates information about the privacy status of the channel.',
    }),
  ),
  topicDetails: Schema.optionalKey(
    ChannelTopicDetailsSchema.annotate({
      description:
        'The topicDetails object encapsulates information about Freebase topics associated with the channel.',
    }),
  ),
}).annotate({ description: 'A *channel* resource contains information about a YouTube channel.' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ChannelBannerResourceSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#channelBannerResource')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channelBannerResource".',
  }),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of this banner image.' })),
}).annotate({
  description: 'A channel banner returned as the response to a channel_banner.insert call.',
})

export type ChannelBannerResource = Schema.Schema.Type<typeof ChannelBannerResourceSchema>

export const ChannelListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(Schema.Array(ChannelSchema)),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#channelListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channelListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type ChannelListResponse = Schema.Schema.Type<typeof ChannelListResponseSchema>

export const ChannelProfileDetailsSchema = Schema.Struct({
  channelId: Schema.optionalKey(Schema.String.annotate({ description: 'The YouTube channel ID.' })),
  channelUrl: Schema.optionalKey(Schema.String.annotate({ description: "The channel's URL." })),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The channel's display name." }),
  ),
  profileImageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The channels's avatar URL." }),
  ),
})

export type ChannelProfileDetails = Schema.Schema.Type<typeof ChannelProfileDetailsSchema>

export const ChannelSectionContentDetailsSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The channel ids for type multiple_channels.',
    }),
  ),
  playlists: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The playlist ids for type single_playlist and multiple_playlists. For singlePlaylist, only one playlistId is allowed.',
    }),
  ),
}).annotate({ description: 'Details about a channelsection, including playlists and channels.' })

export type ChannelSectionContentDetails = Schema.Schema.Type<
  typeof ChannelSectionContentDetailsSchema
>

export const ChannelSectionLocalizationSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: "The localized strings for channel section's title.",
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'ChannelSection localization setting' })

export type ChannelSectionLocalization = Schema.Schema.Type<typeof ChannelSectionLocalizationSchema>

export const ChannelSectionSnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the channel that published the channel section.',
    }),
  ),
  defaultLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The language of the channel section's default title and description.",
      jsonSchemaDeprecated: true,
    }),
  ),
  localized: Schema.optionalKey(
    ChannelSectionLocalizationSchema.annotate({
      description: 'Localized title, read-only.',
      jsonSchemaDeprecated: true,
    }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The position of the channel section in the channel.',
    }),
  ),
  style: Schema.optionalKey(
    Schema.Literals(['channelsectionStyleUnspecified', 'horizontalRow', 'verticalList']).annotate({
      description: 'The style of the channel section.',
      jsonSchemaDeprecated: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: "The channel section's title for multiple_playlists and multiple_channels.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the channel section.' }),
  ),
}).annotate({
  description: 'Basic details about a channel section, including title, style and position.',
})

export type ChannelSectionSnippet = Schema.Schema.Type<typeof ChannelSectionSnippetSchema>

export const ChannelSectionTargetingSchema = Schema.Struct({
  countries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The country the channel section is targeting.',
      jsonSchemaDeprecated: true,
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The language the channel section is targeting.',
      jsonSchemaDeprecated: true,
    }),
  ),
  regions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The region the channel section is targeting.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'ChannelSection targeting setting.' })

export type ChannelSectionTargeting = Schema.Schema.Type<typeof ChannelSectionTargetingSchema>

export const ChannelSectionSchema = Schema.Struct({
  contentDetails: Schema.optionalKey(
    ChannelSectionContentDetailsSchema.annotate({
      description:
        'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the channel section.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#channelSection')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
  }),
  localizations: Schema.optionalKey(
    Schema.Record(Schema.String, ChannelSectionLocalizationSchema).annotate({
      description: 'Localizations for different languages',
      jsonSchemaDeprecated: true,
    }),
  ),
  snippet: Schema.optionalKey(
    ChannelSectionSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the channel section, such as its type, style and title.',
    }),
  ),
  targeting: Schema.optionalKey(
    ChannelSectionTargetingSchema.annotate({
      description:
        'The targeting object contains basic targeting settings about the channel section.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type ChannelSection = Schema.Schema.Type<typeof ChannelSectionSchema>

export const ChannelSectionListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ChannelSectionSchema).annotate({
      description: 'A list of ChannelSections that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#channelSectionListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSectionListResponse".',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type ChannelSectionListResponse = Schema.Schema.Type<typeof ChannelSectionListResponseSchema>

export const ChannelToStoreLinkDetailsBillingDetailsSchema = Schema.Struct({
  billingStatus: Schema.optionalKey(
    Schema.Literals([
      'billingStatusUnspecified',
      'billingStatusPending',
      'billingStatusActive',
      'billingStatusInactive',
    ]).annotate({ description: 'The current billing profile status.' }),
  ),
}).annotate({ description: 'Information specific to billing.' })

export type ChannelToStoreLinkDetailsBillingDetails = Schema.Schema.Type<
  typeof ChannelToStoreLinkDetailsBillingDetailsSchema
>

export const ChannelToStoreLinkDetailsSchema = Schema.Struct({
  billingDetails: Schema.optionalKey(
    ChannelToStoreLinkDetailsBillingDetailsSchema.annotate({
      description: 'Information specific to billing (read-only).',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Google Merchant Center id of the store.' }),
  ),
  storeName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the store.' })),
  storeUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landing page of the store.' }),
  ),
}).annotate({
  description:
    'Information specific to a store on a merchandising platform linked to a YouTube channel.',
})

export type ChannelToStoreLinkDetails = Schema.Schema.Type<typeof ChannelToStoreLinkDetailsSchema>

export const CommentSnippetAuthorChannelIdSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: "The id of the author's YouTube channel, if any." })

export type CommentSnippetAuthorChannelId = Schema.Schema.Type<
  typeof CommentSnippetAuthorChannelIdSchema
>

export const CommentSnippetSchema = Schema.Struct({
  authorChannelId: Schema.optionalKey(CommentSnippetAuthorChannelIdSchema),
  authorChannelUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "Link to the author's YouTube channel, if any." }),
  ),
  authorDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the user who posted the comment.' }),
  ),
  authorProfileImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for the avatar of the user who posted the comment.',
    }),
  ),
  canRate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the current viewer can rate this comment.' }),
  ),
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The id of the corresponding YouTube channel. In case of a channel comment this is the channel the comment refers to. In case of a video comment it's the video's channel.",
    }),
  ),
  likeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The total number of likes this comment has received.',
    }),
  ),
  moderationStatus: Schema.optionalKey(
    Schema.Literals(['published', 'heldForReview', 'likelySpam', 'rejected']).annotate({
      description:
        "The comment's moderation status. Will not be set if the comments were requested through the id filter.",
    }),
  ),
  parentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique id of the parent comment, only set for replies.',
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the comment was originally published.' }),
  ),
  textDisplay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The comment's text. The format is either plain text or HTML dependent on what has been requested. Even the plain text representation may differ from the text originally posted in that it may replace video links with video titles etc.",
    }),
  ),
  textOriginal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The comment's original raw text as initially posted or last updated. The original text will only be returned if it is accessible to the viewer, which is only guaranteed if the viewer is the comment's author.",
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the comment was last updated.' }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the video the comment refers to, if any.' }),
  ),
  viewerRating: Schema.optionalKey(
    Schema.Literals(['none', 'like', 'dislike']).annotate({
      description:
        'The rating the viewer has given to this comment. For the time being this will never return RATE_TYPE_DISLIKE and instead return RATE_TYPE_NONE. This may change in the future.',
    }),
  ),
}).annotate({ description: 'Basic details about a comment, such as its author and text.' })

export type CommentSnippet = Schema.Schema.Type<typeof CommentSnippetSchema>

export const CommentSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the comment.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('youtube#comment'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
  }),
  snippet: Schema.optionalKey(
    CommentSnippetSchema.annotate({
      description: 'The snippet object contains basic details about the comment.',
    }),
  ),
}).annotate({ description: 'A *comment* represents a single YouTube comment.' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({
      description: 'A list of comments that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#commentListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#commentListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type CommentListResponse = Schema.Schema.Type<typeof CommentListResponseSchema>

export const CommentThreadRepliesSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({
      description:
        'A limited number of replies. Unless the number of replies returned equals total_reply_count in the snippet the returned replies are only a subset of the total number of replies.',
    }),
  ),
}).annotate({
  description: 'Comments written in (direct or indirect) reply to the top level comment.',
})

export type CommentThreadReplies = Schema.Schema.Type<typeof CommentThreadRepliesSchema>

export const CommentThreadSnippetSchema = Schema.Struct({
  canReply: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the current viewer of the thread can reply to it. This is viewer specific - other viewers may see a different value for this field.',
    }),
  ),
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The YouTube channel the comments in the thread refer to or the channel with the video the comments refer to. If video_id isn't set the comments refer to the channel itself.",
    }),
  ),
  isPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the thread (and therefore all its comments) is visible to all YouTube users.',
    }),
  ),
  topLevelComment: Schema.optionalKey(
    CommentSchema.annotate({ description: 'The top level comment of this thread.' }),
  ),
  totalReplyCount: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The total number of replies (not including the top level comment).',
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the video the comments refer to, if any. No video_id implies a channel discussion comment.',
    }),
  ),
}).annotate({ description: 'Basic details about a comment thread.' })

export type CommentThreadSnippet = Schema.Schema.Type<typeof CommentThreadSnippetSchema>

export const CommentThreadSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the comment thread.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#commentThread')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
  }),
  replies: Schema.optionalKey(
    CommentThreadRepliesSchema.annotate({
      description:
        'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
    }),
  ),
  snippet: Schema.optionalKey(
    CommentThreadSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the comment thread and also the top level comment.',
    }),
  ),
}).annotate({
  description:
    'A *comment thread* represents information that applies to a top level comment and all its replies. It can also include the top level comment itself and some of the replies.',
})

export type CommentThread = Schema.Schema.Type<typeof CommentThreadSchema>

export const CommentThreadListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(CommentThreadSchema).annotate({
      description: 'A list of comment threads that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#commentThreadListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThreadListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type CommentThreadListResponse = Schema.Schema.Type<typeof CommentThreadListResponseSchema>

export const ContentRatingSchema = Schema.Struct({
  acbRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
    }),
  ),
  agcomRating: Schema.optionalKey(
    Schema.Literals([
      'agcomUnspecified',
      'agcomT',
      'agcomVm14',
      'agcomVm18',
      'agcomUnrated',
    ]).annotate({
      description:
        "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
    }),
  ),
  anatelRating: Schema.optionalKey(
    Schema.Literals([
      'anatelUnspecified',
      'anatelF',
      'anatelI',
      'anatelI7',
      'anatelI10',
      'anatelI12',
      'anatelR',
      'anatelA',
      'anatelUnrated',
    ]).annotate({
      description:
        "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
    }),
  ),
  bbfcRating: Schema.optionalKey(
    Schema.Literals([
      'bbfcUnspecified',
      'bbfcU',
      'bbfcPg',
      'bbfc12a',
      'bbfc12',
      'bbfc15',
      'bbfc18',
      'bbfcR18',
      'bbfcUnrated',
    ]).annotate({ description: "The video's British Board of Film Classification (BBFC) rating." }),
  ),
  bfvcRating: Schema.optionalKey(
    Schema.Literals([
      'bfvcUnspecified',
      'bfvcG',
      'bfvcE',
      'bfvc13',
      'bfvc15',
      'bfvc18',
      'bfvc20',
      'bfvcB',
      'bfvcUnrated',
    ]).annotate({
      description: "The video's rating from Thailand's Board of Film and Video Censors.",
    }),
  ),
  bmukkRating: Schema.optionalKey(
    Schema.Literals([
      'bmukkUnspecified',
      'bmukkAa',
      'bmukk6',
      'bmukk8',
      'bmukk10',
      'bmukk12',
      'bmukk14',
      'bmukk16',
      'bmukkUnrated',
    ]).annotate({
      description:
        "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
    }),
  ),
  catvRating: Schema.optionalKey(
    Schema.Literals([
      'catvUnspecified',
      'catvC',
      'catvC8',
      'catvG',
      'catvPg',
      'catv14plus',
      'catv18plus',
      'catvUnrated',
      'catvE',
    ]).annotate({
      description:
        "Rating system for Canadian TV - Canadian TV Classification System The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
    }),
  ),
  catvfrRating: Schema.optionalKey(
    Schema.Literals([
      'catvfrUnspecified',
      'catvfrG',
      'catvfr8plus',
      'catvfr13plus',
      'catvfr16plus',
      'catvfr18plus',
      'catvfrUnrated',
      'catvfrE',
    ]).annotate({
      description:
        "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
    }),
  ),
  cbfcRating: Schema.optionalKey(
    Schema.Literals([
      'cbfcUnspecified',
      'cbfcU',
      'cbfcUA',
      'cbfcUA7plus',
      'cbfcUA13plus',
      'cbfcUA16plus',
      'cbfcA',
      'cbfcS',
      'cbfcUnrated',
    ]).annotate({
      description: "The video's Central Board of Film Certification (CBFC - India) rating.",
    }),
  ),
  cccRating: Schema.optionalKey(
    Schema.Literals([
      'cccUnspecified',
      'cccTe',
      'ccc6',
      'ccc14',
      'ccc18',
      'ccc18v',
      'ccc18s',
      'cccUnrated',
    ]).annotate({
      description: "The video's Consejo de Calificación Cinematográfica (Chile) rating.",
    }),
  ),
  cceRating: Schema.optionalKey(
    Schema.Literals([
      'cceUnspecified',
      'cceM4',
      'cceM6',
      'cceM12',
      'cceM16',
      'cceM18',
      'cceUnrated',
      'cceM14',
    ]).annotate({
      description: "The video's rating from Portugal's Comissão de Classificação de Espect´culos.",
    }),
  ),
  chfilmRating: Schema.optionalKey(
    Schema.Literals([
      'chfilmUnspecified',
      'chfilm0',
      'chfilm6',
      'chfilm12',
      'chfilm16',
      'chfilm18',
      'chfilmUnrated',
    ]).annotate({ description: "The video's rating in Switzerland." }),
  ),
  chvrsRating: Schema.optionalKey(
    Schema.Literals([
      'chvrsUnspecified',
      'chvrsG',
      'chvrsPg',
      'chvrs14a',
      'chvrs18a',
      'chvrsR',
      'chvrsE',
      'chvrsUnrated',
    ]).annotate({ description: "The video's Canadian Home Video Rating System (CHVRS) rating." }),
  ),
  cicfRating: Schema.optionalKey(
    Schema.Literals(['cicfUnspecified', 'cicfE', 'cicfKtEa', 'cicfKntEna', 'cicfUnrated']).annotate(
      { description: "The video's rating from the Commission de Contrôle des Films (Belgium)." },
    ),
  ),
  cnaRating: Schema.optionalKey(
    Schema.Literals([
      'cnaUnspecified',
      'cnaAp',
      'cna12',
      'cna15',
      'cna18',
      'cna18plus',
      'cnaUnrated',
    ]).annotate({
      description: "The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).",
    }),
  ),
  cncRating: Schema.optionalKey(
    Schema.Literals([
      'cncUnspecified',
      'cncT',
      'cnc10',
      'cnc12',
      'cnc16',
      'cnc18',
      'cncE',
      'cncInterdiction',
      'cncUnrated',
    ]).annotate({
      description: 'Rating system in France - Commission de classification cinematographique',
    }),
  ),
  csaRating: Schema.optionalKey(
    Schema.Literals([
      'csaUnspecified',
      'csaT',
      'csa10',
      'csa12',
      'csa16',
      'csa18',
      'csaInterdiction',
      'csaUnrated',
    ]).annotate({
      description:
        "The video's rating from France's Conseil supérieur de l’audiovisuel, which rates broadcast content.",
    }),
  ),
  cscfRating: Schema.optionalKey(
    Schema.Literals([
      'cscfUnspecified',
      'cscfAl',
      'cscfA',
      'cscf6',
      'cscf9',
      'cscf12',
      'cscf16',
      'cscf18',
      'cscfUnrated',
    ]).annotate({
      description:
        "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
    }),
  ),
  czfilmRating: Schema.optionalKey(
    Schema.Literals([
      'czfilmUnspecified',
      'czfilmU',
      'czfilm12',
      'czfilm14',
      'czfilm18',
      'czfilmUnrated',
    ]).annotate({ description: "The video's rating in the Czech Republic." }),
  ),
  djctqRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCQT - Brazil) rating.",
    }),
  ),
  djctqRatingReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description: 'Reasons that explain why the video received its DJCQT (Brazil) rating.',
    }),
  ),
  ecbmctRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism',
    }),
  ),
  eefilmRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The video's rating in Estonia." }),
  ),
  egfilmRating: Schema.optionalKey(
    Schema.Literals([
      'egfilmUnspecified',
      'egfilmGn',
      'egfilm18',
      'egfilmBn',
      'egfilmUnrated',
    ]).annotate({ description: "The video's rating in Egypt." }),
  ),
  eirinRating: Schema.optionalKey(
    Schema.Literals([
      'eirinUnspecified',
      'eirinG',
      'eirinPg12',
      'eirinR15plus',
      'eirinR18plus',
      'eirinUnrated',
    ]).annotate({
      description: "The video's Eirin (映倫) rating. Eirin is the Japanese rating system.",
    }),
  ),
  fcbmRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The video's rating from Malaysia's Film Censorship Board." }),
  ),
  fcoRating: Schema.optionalKey(
    Schema.Literals([
      'fcoUnspecified',
      'fcoI',
      'fcoIia',
      'fcoIib',
      'fcoIi',
      'fcoIii',
      'fcoUnrated',
    ]).annotate({
      description:
        "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
    }),
  ),
  fmocRating: Schema.optionalKey(
    Schema.Literals([
      'fmocUnspecified',
      'fmocU',
      'fmoc10',
      'fmoc12',
      'fmoc16',
      'fmoc18',
      'fmocE',
      'fmocUnrated',
    ]).annotate({
      description:
        'This property has been deprecated. Use the contentDetails.contentRating.cncRating instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  fpbRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: "The video's rating from South Africa's Film and Publication Board.",
    }),
  ),
  fpbRatingReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description: 'Reasons that explain why the video received its FPB (South Africa) rating.',
    }),
  ),
  fskRating: Schema.optionalKey(
    Schema.Literals([
      'fskUnspecified',
      'fsk0',
      'fsk6',
      'fsk12',
      'fsk16',
      'fsk18',
      'fskUnrated',
    ]).annotate({
      description:
        "The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.",
    }),
  ),
  grfilmRating: Schema.optionalKey(
    Schema.Literals([
      'grfilmUnspecified',
      'grfilmK',
      'grfilmE',
      'grfilmK12',
      'grfilmK13',
      'grfilmK15',
      'grfilmK17',
      'grfilmK18',
      'grfilmUnrated',
    ]).annotate({ description: "The video's rating in Greece." }),
  ),
  icaaRating: Schema.optionalKey(
    Schema.Literals([
      'icaaUnspecified',
      'icaaApta',
      'icaa7',
      'icaa12',
      'icaa13',
      'icaa16',
      'icaa18',
      'icaaX',
      'icaaUnrated',
    ]).annotate({
      description:
        "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
    }),
  ),
  ifcoRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the IFCO website for more information.",
    }),
  ),
  ilfilmRating: Schema.optionalKey(
    Schema.Literals([
      'ilfilmUnspecified',
      'ilfilmAa',
      'ilfilm12',
      'ilfilm14',
      'ilfilm16',
      'ilfilm18',
      'ilfilmUnrated',
    ]).annotate({ description: "The video's rating in Israel." }),
  ),
  incaaRating: Schema.optionalKey(
    Schema.Literals([
      'incaaUnspecified',
      'incaaAtp',
      'incaaSam13',
      'incaaSam16',
      'incaaSam18',
      'incaaC',
      'incaaUnrated',
    ]).annotate({
      description:
        "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
    }),
  ),
  kfcbRating: Schema.optionalKey(
    Schema.Literals([
      'kfcbUnspecified',
      'kfcbG',
      'kfcbPg',
      'kfcb16plus',
      'kfcbR',
      'kfcbUnrated',
    ]).annotate({ description: "The video's rating from the Kenya Film Classification Board." }),
  ),
  kijkwijzerRating: Schema.optionalKey(
    Schema.Literals([
      'kijkwijzerUnspecified',
      'kijkwijzerAl',
      'kijkwijzer6',
      'kijkwijzer9',
      'kijkwijzer12',
      'kijkwijzer16',
      'kijkwijzer18',
      'kijkwijzerUnrated',
    ]).annotate({
      description:
        "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
    }),
  ),
  kmrbRating: Schema.optionalKey(
    Schema.Literals([
      'kmrbUnspecified',
      'kmrbAll',
      'kmrb12plus',
      'kmrb15plus',
      'kmrbTeenr',
      'kmrbR',
      'kmrbUnrated',
    ]).annotate({
      description:
        "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
    }),
  ),
  lsfRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The video's rating from Indonesia's Lembaga Sensor Film." }),
  ),
  mccaaRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The video's rating from Malta's Film Age-Classification Board." }),
  ),
  mccypRating: Schema.optionalKey(
    Schema.Literals([
      'mccypUnspecified',
      'mccypA',
      'mccyp7',
      'mccyp11',
      'mccyp15',
      'mccypUnrated',
    ]).annotate({
      description:
        "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
    }),
  ),
  mcstRating: Schema.optionalKey(
    Schema.Literals([
      'mcstUnspecified',
      'mcstP',
      'mcst0',
      'mcstC13',
      'mcstC16',
      'mcst16plus',
      'mcstC18',
      'mcstGPg',
      'mcstUnrated',
    ]).annotate({ description: "The video's rating system for Vietnam - MCST" }),
  ),
  mdaRating: Schema.optionalKey(
    Schema.Literals([
      'mdaUnspecified',
      'mdaG',
      'mdaPg',
      'mdaPg13',
      'mdaNc16',
      'mdaM18',
      'mdaR21',
      'mdaUnrated',
    ]).annotate({
      description:
        "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, it's Board of Film Censors (BFC).",
    }),
  ),
  medietilsynetRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: "The video's rating from Medietilsynet, the Norwegian Media Authority.",
    }),
  ),
  mekuRating: Schema.optionalKey(
    Schema.Literals([
      'mekuUnspecified',
      'mekuS',
      'meku7',
      'meku12',
      'meku16',
      'meku18',
      'mekuUnrated',
    ]).annotate({
      description:
        "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
    }),
  ),
  menaMpaaRating: Schema.optionalKey(
    Schema.Literals([
      'menaMpaaUnspecified',
      'menaMpaaG',
      'menaMpaaPg',
      'menaMpaaPg13',
      'menaMpaaR',
      'menaMpaaUnrated',
    ]).annotate({
      description:
        'The rating system for MENA countries, a clone of MPAA. It is needed to prevent titles go live w/o additional QC check, since some of them can be inappropriate for the countries at all. See b/33408548 for more details.',
    }),
  ),
  mibacRating: Schema.optionalKey(
    Schema.Literals([
      'mibacUnspecified',
      'mibacT',
      'mibacVap',
      'mibacVm6',
      'mibacVm12',
      'mibacVm14',
      'mibacVm16',
      'mibacVm18',
      'mibacUnrated',
    ]).annotate({
      description:
        "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
    }),
  ),
  mocRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The video's Ministerio de Cultura (Colombia) rating." }),
  ),
  moctwRating: Schema.optionalKey(
    Schema.Literals([
      'moctwUnspecified',
      'moctwG',
      'moctwP',
      'moctwPg',
      'moctwR',
      'moctwUnrated',
      'moctwR12',
      'moctwR15',
    ]).annotate({ description: "The video's rating from Taiwan's Ministry of Culture (文化部)." }),
  ),
  mpaaRating: Schema.optionalKey(
    Schema.Literals([
      'mpaaUnspecified',
      'mpaaG',
      'mpaaPg',
      'mpaaPg13',
      'mpaaR',
      'mpaaNc17',
      'mpaaX',
      'mpaaUnrated',
    ]).annotate({
      description: "The video's Motion Picture Association of America (MPAA) rating.",
    }),
  ),
  mpaatRating: Schema.optionalKey(
    Schema.Literals(['mpaatUnspecified', 'mpaatGb', 'mpaatRb']).annotate({
      description:
        'The rating system for trailer, DVD, and Ad in the US. See http://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html.',
    }),
  ),
  mtrcbRating: Schema.optionalKey(
    Schema.Literals([
      'mtrcbUnspecified',
      'mtrcbG',
      'mtrcbPg',
      'mtrcbR13',
      'mtrcbR16',
      'mtrcbR18',
      'mtrcbX',
      'mtrcbUnrated',
    ]).annotate({
      description:
        "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
    }),
  ),
  nbcRating: Schema.optionalKey(
    Schema.Literals([
      'nbcUnspecified',
      'nbcG',
      'nbcPg',
      'nbc12plus',
      'nbc15plus',
      'nbc18plus',
      'nbc18plusr',
      'nbcPu',
      'nbcUnrated',
    ]).annotate({
      description: "The video's rating from the Maldives National Bureau of Classification.",
    }),
  ),
  nbcplRating: Schema.optionalKey(
    Schema.Literals([
      'nbcplUnspecified',
      'nbcplI',
      'nbcplIi',
      'nbcplIii',
      'nbcplIv',
      'nbcpl18plus',
      'nbcplUnrated',
    ]).annotate({ description: "The video's rating in Poland." }),
  ),
  nfrcRating: Schema.optionalKey(
    Schema.Literals([
      'nfrcUnspecified',
      'nfrcA',
      'nfrcB',
      'nfrcC',
      'nfrcD',
      'nfrcX',
      'nfrcUnrated',
    ]).annotate({ description: "The video's rating from the Bulgarian National Film Center." }),
  ),
  nfvcbRating: Schema.optionalKey(
    Schema.Literals([
      'nfvcbUnspecified',
      'nfvcbG',
      'nfvcbPg',
      'nfvcb12',
      'nfvcb12a',
      'nfvcb15',
      'nfvcb18',
      'nfvcbRe',
      'nfvcbUnrated',
    ]).annotate({
      description: "The video's rating from Nigeria's National Film and Video Censors Board.",
    }),
  ),
  nkclvRating: Schema.optionalKey(
    Schema.Literals([
      'nkclvUnspecified',
      'nkclvU',
      'nkclv7plus',
      'nkclv12plus',
      'nkclv16plus',
      'nkclv18plus',
      'nkclvUnrated',
    ]).annotate({
      description:
        "The video's rating from the Nacionãlais Kino centrs (National Film Centre of Latvia).",
    }),
  ),
  nmcRating: Schema.optionalKey(
    Schema.Literals([
      'nmcUnspecified',
      'nmcG',
      'nmcPg',
      'nmcPg13',
      'nmcPg15',
      'nmc15plus',
      'nmc18plus',
      'nmc18tc',
      'nmcUnrated',
    ]).annotate({
      description: 'The National Media Council ratings system for United Arab Emirates.',
    }),
  ),
  oflcRating: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
    }),
  ),
  pefilmRating: Schema.optionalKey(
    Schema.Literals([
      'pefilmUnspecified',
      'pefilmPt',
      'pefilmPg',
      'pefilm14',
      'pefilm18',
      'pefilmUnrated',
    ]).annotate({ description: "The video's rating in Peru." }),
  ),
  rcnofRating: Schema.optionalKey(
    Schema.Literals([
      'rcnofUnspecified',
      'rcnofI',
      'rcnofIi',
      'rcnofIii',
      'rcnofIv',
      'rcnofV',
      'rcnofVi',
      'rcnofUnrated',
    ]).annotate({
      description:
        "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
    }),
  ),
  resorteviolenciaRating: Schema.optionalKey(
    Schema.Literals([
      'resorteviolenciaUnspecified',
      'resorteviolenciaA',
      'resorteviolenciaB',
      'resorteviolenciaC',
      'resorteviolenciaD',
      'resorteviolenciaE',
      'resorteviolenciaUnrated',
    ]).annotate({ description: "The video's rating in Venezuela." }),
  ),
  rtcRating: Schema.optionalKey(
    Schema.Literals([
      'rtcUnspecified',
      'rtcAa',
      'rtcA',
      'rtcB',
      'rtcB15',
      'rtcC',
      'rtcD',
      'rtcUnrated',
    ]).annotate({
      description:
        "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
    }),
  ),
  rteRating: Schema.optionalKey(
    Schema.Literals(['rteUnspecified', 'rteGa', 'rteCh', 'rtePs', 'rteMa', 'rteUnrated']).annotate({
      description: "The video's rating from Ireland's Raidió Teilifís Éireann.",
    }),
  ),
  russiaRating: Schema.optionalKey(
    Schema.Literals([
      'russiaUnspecified',
      'russia0',
      'russia6',
      'russia12',
      'russia16',
      'russia18',
      'russiaUnrated',
    ]).annotate({
      description:
        "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
    }),
  ),
  skfilmRating: Schema.optionalKey(
    Schema.Literals([
      'skfilmUnspecified',
      'skfilmG',
      'skfilmP2',
      'skfilmP5',
      'skfilmP8',
      'skfilmUnrated',
    ]).annotate({ description: "The video's rating in Slovakia." }),
  ),
  smaisRating: Schema.optionalKey(
    Schema.Literals([
      'smaisUnspecified',
      'smaisL',
      'smais7',
      'smais12',
      'smais14',
      'smais16',
      'smais18',
      'smaisUnrated',
    ]).annotate({ description: "The video's rating in Iceland." }),
  ),
  smsaRating: Schema.optionalKey(
    Schema.Literals([
      'smsaUnspecified',
      'smsaA',
      'smsa7',
      'smsa11',
      'smsa15',
      'smsaUnrated',
    ]).annotate({
      description: "The video's rating from Statens medieråd (Sweden's National Media Council).",
    }),
  ),
  tvpgRating: Schema.optionalKey(
    Schema.Literals([
      'tvpgUnspecified',
      'tvpgY',
      'tvpgY7',
      'tvpgY7Fv',
      'tvpgG',
      'tvpgPg',
      'pg14',
      'tvpgMa',
      'tvpgUnrated',
    ]).annotate({ description: "The video's TV Parental Guidelines (TVPG) rating." }),
  ),
  ytRating: Schema.optionalKey(
    Schema.Literals(['ytUnspecified', 'ytAgeRestricted']).annotate({
      description: 'A rating that YouTube uses to identify age-restricted content.',
    }),
  ),
}).annotate({
  description:
    'Ratings schemes. The country-specific ratings are mostly for movies and shows. LINT.IfChange',
})

export type ContentRating = Schema.Schema.Type<typeof ContentRatingSchema>

export const CuepointSchema = Schema.Struct({
  cueType: Schema.optionalKey(Schema.Literals(['cueTypeUnspecified', 'cueTypeAd'])),
  durationSecs: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The duration of this cuepoint.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier for cuepoint resource.' }),
  ),
  insertionOffsetTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
    }),
  ),
  walltimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
    }),
  ),
}).annotate({
  description:
    'Note that there may be a 5-second end-point resolution issue. For instance, if a cuepoint comes in for 22:03:27, we may stuff the cuepoint into 22:03:25 or 22:03:30, depending. This is an artifact of HLS.',
})

export type Cuepoint = Schema.Schema.Type<typeof CuepointSchema>

export const CuepointScheduleSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field is semantically required. If it is set false or not set, other fields in this message will be ignored.',
    }),
  ),
  pauseAdsUntil: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, automatic cuepoint insertion is paused until this timestamp ("No Ad Zone"). The value is specified in ISO 8601 format.',
    }),
  ),
  repeatIntervalSecs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Interval frequency in seconds that api uses to insert cuepoints automatically.',
    }),
  ),
  scheduleStrategy: Schema.optionalKey(
    Schema.Literals(['scheduleStrategyUnspecified', 'concurrent', 'nonConcurrent']).annotate({
      description: 'The strategy to use when scheduling cuepoints.',
    }),
  ),
}).annotate({ description: 'Schedule to insert cuepoints into a broadcast by ads automator.' })

export type CuepointSchedule = Schema.Schema.Type<typeof CuepointScheduleSchema>

export const GeoPointSchema = Schema.Struct({
  altitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Altitude above the reference ellipsoid, in meters.' }),
  ),
  latitude: Schema.optionalKey(Schema.Number.annotate({ description: 'Latitude in degrees.' })),
  longitude: Schema.optionalKey(Schema.Number.annotate({ description: 'Longitude in degrees.' })),
}).annotate({ description: 'Geographical coordinates of a point, in WGS84.' })

export type GeoPoint = Schema.Schema.Type<typeof GeoPointSchema>

export const I18nLanguageSnippetSchema = Schema.Struct({
  hl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short BCP-47 code that uniquely identifies a language.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human-readable name of the language in the language itself.',
    }),
  ),
}).annotate({
  description:
    'Basic details about an i18n language, such as language code and human-readable name.',
})

export type I18nLanguageSnippet = Schema.Schema.Type<typeof I18nLanguageSnippetSchema>

export const I18nLanguageSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the i18n language.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#i18nLanguage')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguage".',
  }),
  snippet: Schema.optionalKey(
    I18nLanguageSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the i18n language, such as language code and human-readable name.',
    }),
  ),
}).annotate({
  description:
    'An *i18nLanguage* resource identifies a UI language currently supported by YouTube.',
})

export type I18nLanguage = Schema.Schema.Type<typeof I18nLanguageSchema>

export const I18nLanguageListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(I18nLanguageSchema).annotate({
      description:
        'A list of supported i18n languages. In this map, the i18n language ID is the map key, and its value is the corresponding i18nLanguage resource.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#i18nLanguageListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguageListResponse".',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The visitorId identifies the visitor.' }),
  ),
})

export type I18nLanguageListResponse = Schema.Schema.Type<typeof I18nLanguageListResponseSchema>

export const I18nRegionSnippetSchema = Schema.Struct({
  gl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The region code as a 2-letter ISO country code.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the region.' }),
  ),
}).annotate({
  description: 'Basic details about an i18n region, such as region code and human-readable name.',
})

export type I18nRegionSnippet = Schema.Schema.Type<typeof I18nRegionSnippetSchema>

export const I18nRegionSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the i18n region.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#i18nRegion')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegion".',
  }),
  snippet: Schema.optionalKey(
    I18nRegionSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the i18n region, such as region code and human-readable name.',
    }),
  ),
}).annotate({
  description: 'A *i18nRegion* resource identifies a region where YouTube is available.',
})

export type I18nRegion = Schema.Schema.Type<typeof I18nRegionSchema>

export const I18nRegionListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(I18nRegionSchema).annotate({
      description:
        'A list of regions where YouTube is available. In this map, the i18n region ID is the map key, and its value is the corresponding i18nRegion resource.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#i18nRegionListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegionListResponse".',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type I18nRegionListResponse = Schema.Schema.Type<typeof I18nRegionListResponseSchema>

export const InvideoPositionSchema = Schema.Struct({
  cornerPosition: Schema.optionalKey(
    Schema.Literals(['topLeft', 'topRight', 'bottomLeft', 'bottomRight']).annotate({
      description: 'Describes in which corner of the video the visual widget will appear.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('corner').annotate({ description: 'Defines the position type.' }),
  ),
}).annotate({
  description:
    'Describes the spatial position of a visual widget inside a video. It is a union of various position types, out of which only will be set one.',
})

export type InvideoPosition = Schema.Schema.Type<typeof InvideoPositionSchema>

export const InvideoTimingSchema = Schema.Struct({
  durationMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the duration in milliseconds for which the promotion should be displayed. If missing, the client should use the default.',
    }),
  ),
  offsetMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the time at which the promotion will appear. Depending on the value of type the value of the offsetMs field will represent a time offset from the start or from the end of the video, expressed in milliseconds.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['offsetFromStart', 'offsetFromEnd']).annotate({
      description:
        'Describes a timing type. If the value is offsetFromStart, then the offsetMs field represents an offset from the start of the video. If the value is offsetFromEnd, then the offsetMs field represents an offset from the end of the video.',
    }),
  ),
}).annotate({ description: 'Describes a temporal position of a visual widget inside a video.' })

export type InvideoTiming = Schema.Schema.Type<typeof InvideoTimingSchema>

export const InvideoBrandingSchema = Schema.Struct({
  imageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The bytes the uploaded image. Only used in api to youtube communication.',
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url of the uploaded image. Only used in apiary to api communication.',
    }),
  ),
  position: Schema.optionalKey(
    InvideoPositionSchema.annotate({
      description:
        'The spatial position within the video where the branding watermark will be displayed.',
    }),
  ),
  targetChannelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The channel to which this branding links. If not present it defaults to the current channel.',
    }),
  ),
  timing: Schema.optionalKey(
    InvideoTimingSchema.annotate({
      description: 'The temporal position within the video where watermark will be displayed.',
    }),
  ),
}).annotate({ description: 'LINT.IfChange Describes an invideo branding.' })

export type InvideoBranding = Schema.Schema.Type<typeof InvideoBrandingSchema>

export const LevelDetailsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name that should be used when referring to this level.',
    }),
  ),
})

export type LevelDetails = Schema.Schema.Type<typeof LevelDetailsSchema>

export const MonitorStreamInfoSchema = Schema.Struct({
  broadcastStreamDelayMs: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'If you have set the enableMonitorStream property to true, then this property determines the length of the live broadcast delay.',
    }),
  ),
  embedHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTML code that embeds a player that plays the monitor stream.',
    }),
  ),
  enableMonitorStream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This value determines whether the monitor stream is enabled for the broadcast. If the monitor stream is enabled, then YouTube will broadcast the event content on a special stream intended only for the broadcaster's consumption. The broadcaster can use the stream to review the event content and also to identify the optimal times to insert cuepoints. You need to set this value to true if you intend to have a broadcast delay for your event. *Note:* This property cannot be updated once the broadcast is in the testing or live state.",
    }),
  ),
}).annotate({ description: 'Settings and Info of the monitor stream' })

export type MonitorStreamInfo = Schema.Schema.Type<typeof MonitorStreamInfoSchema>

export const LiveBroadcastContentDetailsSchema = Schema.Struct({
  boundStreamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This value uniquely identifies the live stream bound to the broadcast.',
    }),
  ),
  boundStreamLastUpdateTimeMs: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time that the live stream referenced by boundStreamId was last updated.',
    }),
  ),
  closedCaptionsType: Schema.optionalKey(
    Schema.Literals([
      'closedCaptionsTypeUnspecified',
      'closedCaptionsDisabled',
      'closedCaptionsHttpPost',
      'closedCaptionsEmbedded',
    ]),
  ),
  enableAutoStart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This setting indicates whether auto start is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
    }),
  ),
  enableAutoStop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This setting indicates whether auto stop is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
    }),
  ),
  enableClosedCaptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This setting indicates whether HTTP POST closed captioning is enabled for this broadcast. The ingestion URL of the closed captions is returned through the liveStreams API. This is mutually exclusive with using the closed_captions_type property, and is equivalent to setting closed_captions_type to CLOSED_CAPTIONS_HTTP_POST.',
      jsonSchemaDeprecated: true,
    }),
  ),
  enableContentEncryption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This setting indicates whether YouTube should enable content encryption for the broadcast.',
    }),
  ),
  enableDvr: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This setting determines whether viewers can access DVR controls while watching the video. DVR controls enable the viewer to control the video playback experience by pausing, rewinding, or fast forwarding content. The default value for this property is true. *Important:* You must set the value to true and also set the enableArchive property's value to true if you want to make playback available immediately after the broadcast ends.",
    }),
  ),
  enableEmbed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This setting indicates whether the broadcast video can be played in an embedded player. If you choose to archive the video (using the enableArchive property), this setting will also apply to the archived video.',
    }),
  ),
  enableLowLatency: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this broadcast has low latency enabled.',
      jsonSchemaDeprecated: true,
    }),
  ),
  latencyPreference: Schema.optionalKey(
    Schema.Literals(['latencyPreferenceUnspecified', 'normal', 'low', 'ultraLow']).annotate({
      description:
        'If both this and enable_low_latency are set, they must match. LATENCY_NORMAL should match enable_low_latency=false LATENCY_LOW should match enable_low_latency=true LATENCY_ULTRA_LOW should have enable_low_latency omitted.',
    }),
  ),
  mesh: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mesh for projecting the video if projection is mesh. The mesh value must be a UTF-8 string containing the base-64 encoding of 3D mesh data that follows the Spherical Video V2 RFC specification for an mshp box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.',
    }),
  ),
  monitorStream: Schema.optionalKey(
    MonitorStreamInfoSchema.annotate({
      description:
        'The monitorStream object contains information about the monitor stream, which the broadcaster can use to review the event content before the broadcast stream is shown publicly.',
    }),
  ),
  projection: Schema.optionalKey(
    Schema.Literals(['projectionUnspecified', 'rectangular', '360', 'mesh']).annotate({
      description: 'The projection format of this broadcast. This defaults to rectangular.',
    }),
  ),
  recordFromStart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Automatically start recording after the event goes live. The default value for this property is true. *Important:* You must also set the enableDvr property's value to true if you want the playback to be available immediately after the broadcast ends. If you set this property's value to true but do not also set the enableDvr property to true, there may be a delay of around one day before the archived video will be available for playback.",
    }),
  ),
  startWithSlate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This setting indicates whether the broadcast should automatically begin with an in-stream slate when you update the broadcast's status to live. After updating the status, you then need to send a liveCuepoints.insert request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
    }),
  ),
  stereoLayout: Schema.optionalKey(
    Schema.Literals(['stereoLayoutUnspecified', 'mono', 'leftRight', 'topBottom']).annotate({
      description: 'The 3D stereo layout of this broadcast. This defaults to mono.',
    }),
  ),
}).annotate({ description: 'Detailed settings of a broadcast.' })

export type LiveBroadcastContentDetails = Schema.Schema.Type<
  typeof LiveBroadcastContentDetailsSchema
>

export const LiveBroadcastMonetizationDetailsSchema = Schema.Struct({
  cuepointSchedule: Schema.optionalKey(CuepointScheduleSchema),
}).annotate({ description: 'Monetization settings of a broadcast.' })

export type LiveBroadcastMonetizationDetails = Schema.Schema.Type<
  typeof LiveBroadcastMonetizationDetailsSchema
>

export const LiveBroadcastSnippetSchema = Schema.Struct({
  actualEndTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
    }),
  ),
  actualStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
    }),
  ),
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The broadcast's description. As with the title, you can set this field by modifying the broadcast resource or by setting the description field of the corresponding video resource.",
    }),
  ),
  isDefaultBroadcast: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this broadcast is the default broadcast. Internal only.',
    }),
  ),
  liveChatId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the live chat for this broadcast.' }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
    }),
  ),
  scheduledEndTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the broadcast is scheduled to end.' }),
  ),
  scheduledStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the broadcast is scheduled to start.' }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the broadcast. For each nested object in this object, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The broadcast's title. Note that the broadcast represents exactly one YouTube video. You can set this field by modifying the broadcast resource or by setting the title field of the corresponding video resource.",
    }),
  ),
}).annotate({ description: 'Basic broadcast information.' })

export type LiveBroadcastSnippet = Schema.Schema.Type<typeof LiveBroadcastSnippetSchema>

export const LiveBroadcastStatisticsSchema = Schema.Struct({
  concurrentViewers: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
    }),
  ),
}).annotate({
  description:
    'Statistics about the live broadcast. These represent a snapshot of the values at the time of the request. Statistics are only returned for live broadcasts.',
})

export type LiveBroadcastStatistics = Schema.Schema.Type<typeof LiveBroadcastStatisticsSchema>

export const LiveBroadcastStatusSchema = Schema.Struct({
  lifeCycleStatus: Schema.optionalKey(
    Schema.Literals([
      'lifeCycleStatusUnspecified',
      'created',
      'ready',
      'testing',
      'live',
      'complete',
      'revoked',
      'testStarting',
      'liveStarting',
    ]).annotate({
      description:
        "The broadcast's status. The status can be updated using the API's liveBroadcasts.transition method.",
    }),
  ),
  liveBroadcastPriority: Schema.optionalKey(
    Schema.Literals(['liveBroadcastPriorityUnspecified', 'low', 'normal', 'high']).annotate({
      description: 'Priority of the live broadcast event (internal state).',
    }),
  ),
  madeForKids: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the broadcast is made for kids or not, decided by YouTube instead of the creator. This field is read only.',
    }),
  ),
  privacyStatus: Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private']).annotate({
      description:
        "The broadcast's privacy status. Note that the broadcast represents exactly one YouTube video, so the privacy settings are identical to those supported for videos. In addition, you can set this field by modifying the broadcast resource or by setting the privacyStatus field of the corresponding video resource.",
    }),
  ),
  recordingStatus: Schema.optionalKey(
    Schema.Literals([
      'liveBroadcastRecordingStatusUnspecified',
      'notRecording',
      'recording',
      'recorded',
    ]).annotate({ description: "The broadcast's recording status." }),
  ),
  selfDeclaredMadeForKids: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field will be set to True if the creator declares the broadcast to be kids only: go/live-cw-work.',
    }),
  ),
}).annotate({ description: 'Live broadcast state.' })

export type LiveBroadcastStatus = Schema.Schema.Type<typeof LiveBroadcastStatusSchema>

export const LiveBroadcastSchema = Schema.Struct({
  contentDetails: Schema.optionalKey(
    LiveBroadcastContentDetailsSchema.annotate({
      description:
        "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube assigns to uniquely identify the broadcast.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveBroadcast')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
  }),
  monetizationDetails: Schema.optionalKey(
    LiveBroadcastMonetizationDetailsSchema.annotate({
      description:
        "The monetizationDetails object contains information about the event's monetization details.",
    }),
  ),
  snippet: Schema.optionalKey(
    LiveBroadcastSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
    }),
  ),
  statistics: Schema.optionalKey(
    LiveBroadcastStatisticsSchema.annotate({
      description:
        "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
    }),
  ),
  status: Schema.optionalKey(
    LiveBroadcastStatusSchema.annotate({
      description: "The status object contains information about the event's status.",
    }),
  ),
}).annotate({
  description:
    'A *liveBroadcast* resource represents an event that will be streamed, via live video, on YouTube.',
})

export type LiveBroadcast = Schema.Schema.Type<typeof LiveBroadcastSchema>

export const LiveBroadcastListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(LiveBroadcastSchema).annotate({
      description: 'A list of broadcasts that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveBroadcastListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcastListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type LiveBroadcastListResponse = Schema.Schema.Type<typeof LiveBroadcastListResponseSchema>

export const LiveChatBanSnippetSchema = Schema.Struct({
  banDurationSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration of a ban, only filled if the ban has type TEMPORARY.',
    }),
  ),
  bannedUserDetails: Schema.optionalKey(ChannelProfileDetailsSchema),
  liveChatId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The chat this ban is pertinent to.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['liveChatBanTypeUnspecified', 'permanent', 'temporary']).annotate({
      description: 'The type of ban.',
    }),
  ),
})

export type LiveChatBanSnippet = Schema.Schema.Type<typeof LiveChatBanSnippetSchema>

export const LiveChatBanSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube assigns to uniquely identify the ban.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveChatBan')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
  }),
  snippet: Schema.optionalKey(
    LiveChatBanSnippetSchema.annotate({
      description: 'The `snippet` object contains basic details about the ban.',
    }),
  ),
}).annotate({
  description: 'A `__liveChatBan__` resource represents a ban for a YouTube live chat.',
})

export type LiveChatBan = Schema.Schema.Type<typeof LiveChatBanSchema>

export const LiveChatFanFundingEventDetailsSchema = Schema.Struct({
  amountDisplayString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    }),
  ),
  amountMicros: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of the fund.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency in which the fund was made.' }),
  ),
  userComment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The comment added by the user to this fan funding event.',
    }),
  ),
})

export type LiveChatFanFundingEventDetails = Schema.Schema.Type<
  typeof LiveChatFanFundingEventDetailsSchema
>

export const LiveChatGiftMembershipReceivedDetailsSchema = Schema.Struct({
  associatedMembershipGiftingMessageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the membership gifting message that is related to this gift membership. This ID will always refer to a message whose type is 'membershipGiftingEvent'.",
    }),
  ),
  gifterChannelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.',
    }),
  ),
  memberLevelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
})

export type LiveChatGiftMembershipReceivedDetails = Schema.Schema.Type<
  typeof LiveChatGiftMembershipReceivedDetailsSchema
>

export const LiveChatMemberMilestoneChatDetailsSchema = Schema.Struct({
  memberLevelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Level at which the viever is a member. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
  memberMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'The total amount of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months as is being displayed to YouTube users.',
    }),
  ),
  userComment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The comment added by the member to this Member Milestone Chat. This field is empty for messages without a comment from the member.',
    }),
  ),
})

export type LiveChatMemberMilestoneChatDetails = Schema.Schema.Type<
  typeof LiveChatMemberMilestoneChatDetailsSchema
>

export const LiveChatMembershipGiftingDetailsSchema = Schema.Struct({
  giftMembershipsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of gift memberships purchased by the user.',
    }),
  ),
  giftMembershipsLevelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the level of the gift memberships purchased by the user. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
})

export type LiveChatMembershipGiftingDetails = Schema.Schema.Type<
  typeof LiveChatMembershipGiftingDetailsSchema
>

export const LiveChatMessageAuthorDetailsSchema = Schema.Struct({
  channelId: Schema.optionalKey(Schema.String.annotate({ description: 'The YouTube channel ID.' })),
  channelUrl: Schema.optionalKey(Schema.String.annotate({ description: "The channel's URL." })),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The channel's display name." }),
  ),
  isChatModerator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the author is a moderator of the live chat.' }),
  ),
  isChatOwner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the author is the owner of the live chat.' }),
  ),
  isChatSponsor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the author is a sponsor of the live chat.' }),
  ),
  isVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the author's identity has been verified by YouTube.",
    }),
  ),
  profileImageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The channels's avatar URL." }),
  ),
})

export type LiveChatMessageAuthorDetails = Schema.Schema.Type<
  typeof LiveChatMessageAuthorDetailsSchema
>

export const LiveChatMessageDeletedDetailsSchema = Schema.Struct({
  deletedMessageId: Schema.optionalKey(Schema.String),
})

export type LiveChatMessageDeletedDetails = Schema.Schema.Type<
  typeof LiveChatMessageDeletedDetailsSchema
>

export const LiveChatMessageRetractedDetailsSchema = Schema.Struct({
  retractedMessageId: Schema.optionalKey(Schema.String),
})

export type LiveChatMessageRetractedDetails = Schema.Schema.Type<
  typeof LiveChatMessageRetractedDetailsSchema
>

export const LiveChatNewSponsorDetailsSchema = Schema.Struct({
  isUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the viewer just had upgraded from a lower level. For viewers that were not members at the time of purchase, this field is false.',
    }),
  ),
  memberLevelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Level that the viewer just had joined. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    }),
  ),
})

export type LiveChatNewSponsorDetails = Schema.Schema.Type<typeof LiveChatNewSponsorDetailsSchema>

export const LiveChatPollDetailsPollMetadataPollOptionSchema = Schema.Struct({
  optionText: Schema.optionalKey(Schema.String),
  tally: Schema.optionalKey(Schema.String),
})

export type LiveChatPollDetailsPollMetadataPollOption = Schema.Schema.Type<
  typeof LiveChatPollDetailsPollMetadataPollOptionSchema
>

export const LiveChatPollDetailsPollMetadataSchema = Schema.Struct({
  options: Schema.optionalKey(
    Schema.Array(LiveChatPollDetailsPollMetadataPollOptionSchema).annotate({
      description: 'The options will be returned in the order that is displayed in 1P',
    }),
  ),
  questionText: Schema.optionalKey(Schema.String),
})

export type LiveChatPollDetailsPollMetadata = Schema.Schema.Type<
  typeof LiveChatPollDetailsPollMetadataSchema
>

export const LiveChatPollDetailsSchema = Schema.Struct({
  metadata: Schema.optionalKey(LiveChatPollDetailsPollMetadataSchema),
  status: Schema.optionalKey(Schema.Literals(['unknown', 'active', 'closed'])),
})

export type LiveChatPollDetails = Schema.Schema.Type<typeof LiveChatPollDetailsSchema>

export const LiveChatSuperChatDetailsSchema = Schema.Struct({
  amountDisplayString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    }),
  ),
  amountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency in which the purchase was made.' }),
  ),
  tier: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
    }),
  ),
  userComment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The comment added by the user to this Super Chat event.',
    }),
  ),
})

export type LiveChatSuperChatDetails = Schema.Schema.Type<typeof LiveChatSuperChatDetailsSchema>

export const SuperStickerMetadataSchema = Schema.Struct({
  altText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internationalized alt text that describes the sticker image and any animation associated with it.',
    }),
  ),
  altTextLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the localization language in which the alt text is returned.',
    }),
  ),
  stickerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the Super Sticker. This is a shorter form of the alt_text that includes pack name and a recognizable characteristic of the sticker.',
    }),
  ),
})

export type SuperStickerMetadata = Schema.Schema.Type<typeof SuperStickerMetadataSchema>

export const LiveChatSuperStickerDetailsSchema = Schema.Struct({
  amountDisplayString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    }),
  ),
  amountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency in which the purchase was made.' }),
  ),
  superStickerMetadata: Schema.optionalKey(
    SuperStickerMetadataSchema.annotate({ description: 'Information about the Super Sticker.' }),
  ),
  tier: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
    }),
  ),
})

export type LiveChatSuperStickerDetails = Schema.Schema.Type<
  typeof LiveChatSuperStickerDetailsSchema
>

export const LiveChatTextMessageDetailsSchema = Schema.Struct({
  messageText: Schema.optionalKey(Schema.String.annotate({ description: "The user's message." })),
})

export type LiveChatTextMessageDetails = Schema.Schema.Type<typeof LiveChatTextMessageDetailsSchema>

export const LiveChatUserBannedMessageDetailsSchema = Schema.Struct({
  banDurationSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration of the ban. This property is only present if the banType is temporary.',
    }),
  ),
  banType: Schema.optionalKey(
    Schema.Literals(['permanent', 'temporary']).annotate({ description: 'The type of ban.' }),
  ),
  bannedUserDetails: Schema.optionalKey(
    ChannelProfileDetailsSchema.annotate({
      description: 'The details of the user that was banned.',
    }),
  ),
})

export type LiveChatUserBannedMessageDetails = Schema.Schema.Type<
  typeof LiveChatUserBannedMessageDetailsSchema
>

export const LiveChatMessageSnippetSchema = Schema.Struct({
  authorChannelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the user that authored this message, this field is not always filled. textMessageEvent - the user that wrote the message fanFundingEvent - the user that funded the broadcast newSponsorEvent - the user that just became a sponsor memberMilestoneChatEvent - the member that sent the message membershipGiftingEvent - the user that made the purchase giftMembershipReceivedEvent - the user that received the gift membership messageDeletedEvent - the moderator that took the action messageRetractedEvent - the author that retracted their message userBannedEvent - the moderator that took the action superChatEvent - the user that made the purchase superStickerEvent - the user that made the purchase pollEvent - the user that created the poll',
    }),
  ),
  displayMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains a string that can be displayed to the user. If this field is not present the message is silent, at the moment only messages of type TOMBSTONE and CHAT_ENDED_EVENT are silent.',
    }),
  ),
  fanFundingEventDetails: Schema.optionalKey(
    LiveChatFanFundingEventDetailsSchema.annotate({
      description:
        "Details about the funding event, this is only set if the type is 'fanFundingEvent'.",
      jsonSchemaDeprecated: true,
    }),
  ),
  giftMembershipReceivedDetails: Schema.optionalKey(
    LiveChatGiftMembershipReceivedDetailsSchema.annotate({
      description:
        "Details about the Gift Membership Received event, this is only set if the type is 'giftMembershipReceivedEvent'.",
    }),
  ),
  hasDisplayContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the message has display content that should be displayed to users.',
    }),
  ),
  liveChatId: Schema.optionalKey(Schema.String),
  memberMilestoneChatDetails: Schema.optionalKey(
    LiveChatMemberMilestoneChatDetailsSchema.annotate({
      description:
        "Details about the Member Milestone Chat event, this is only set if the type is 'memberMilestoneChatEvent'.",
    }),
  ),
  membershipGiftingDetails: Schema.optionalKey(
    LiveChatMembershipGiftingDetailsSchema.annotate({
      description:
        "Details about the Membership Gifting event, this is only set if the type is 'membershipGiftingEvent'.",
    }),
  ),
  messageDeletedDetails: Schema.optionalKey(LiveChatMessageDeletedDetailsSchema),
  messageRetractedDetails: Schema.optionalKey(LiveChatMessageRetractedDetailsSchema),
  newSponsorDetails: Schema.optionalKey(
    LiveChatNewSponsorDetailsSchema.annotate({
      description:
        'Details about the New Member Announcement event, this is only set if the type is \'newSponsorEvent\'. Please note that "member" is the new term for "sponsor".',
    }),
  ),
  pollDetails: Schema.optionalKey(
    LiveChatPollDetailsSchema.annotate({
      description: "Details about the poll event, this is only set if the type is 'pollEvent'.",
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the message was orignally published.' }),
  ),
  superChatDetails: Schema.optionalKey(
    LiveChatSuperChatDetailsSchema.annotate({
      description:
        "Details about the Super Chat event, this is only set if the type is 'superChatEvent'.",
    }),
  ),
  superStickerDetails: Schema.optionalKey(
    LiveChatSuperStickerDetailsSchema.annotate({
      description:
        "Details about the Super Sticker event, this is only set if the type is 'superStickerEvent'.",
    }),
  ),
  textMessageDetails: Schema.optionalKey(
    LiveChatTextMessageDetailsSchema.annotate({
      description:
        "Details about the text message, this is only set if the type is 'textMessageEvent'.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The type of message, this will always be present, it determines the contents of the message as well as which fields will be present.',
    }),
  ),
  userBannedDetails: Schema.optionalKey(LiveChatUserBannedMessageDetailsSchema),
}).annotate({ description: 'Next ID: 34' })

export type LiveChatMessageSnippet = Schema.Schema.Type<typeof LiveChatMessageSnippetSchema>

export const LiveChatMessageSchema = Schema.Struct({
  authorDetails: Schema.optionalKey(
    LiveChatMessageAuthorDetailsSchema.annotate({
      description:
        'The authorDetails object contains basic details about the user that posted this message.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube assigns to uniquely identify the message.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveChatMessage')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
  }),
  snippet: Schema.optionalKey(
    LiveChatMessageSnippetSchema.annotate({
      description: 'The snippet object contains basic details about the message.',
    }),
  ),
}).annotate({
  description: 'A *liveChatMessage* resource represents a chat message in a YouTube Live Chat.',
})

export type LiveChatMessage = Schema.Schema.Type<typeof LiveChatMessageSchema>

export const LiveChatMessageListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(Schema.Array(LiveChatMessageSchema)),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveChatMessageListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessageListResponse".',
  }),
  nextPageToken: Schema.optionalKey(Schema.String),
  offlineAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the underlying stream went offline.' }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  pollingIntervalMillis: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The amount of time the client should wait before polling again.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type LiveChatMessageListResponse = Schema.Schema.Type<
  typeof LiveChatMessageListResponseSchema
>

export const LiveChatModeratorSnippetSchema = Schema.Struct({
  liveChatId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the live chat this moderator can act on.' }),
  ),
  moderatorDetails: Schema.optionalKey(
    ChannelProfileDetailsSchema.annotate({ description: 'Details about the moderator.' }),
  ),
})

export type LiveChatModeratorSnippet = Schema.Schema.Type<typeof LiveChatModeratorSnippetSchema>

export const LiveChatModeratorSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube assigns to uniquely identify the moderator.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveChatModerator')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
  }),
  snippet: Schema.optionalKey(
    LiveChatModeratorSnippetSchema.annotate({
      description: 'The snippet object contains basic details about the moderator.',
    }),
  ),
}).annotate({
  description:
    'A *liveChatModerator* resource represents a moderator for a YouTube live chat. A chat moderator has the ability to ban/unban users from a chat, remove message, etc.',
})

export type LiveChatModerator = Schema.Schema.Type<typeof LiveChatModeratorSchema>

export const LiveChatModeratorListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(LiveChatModeratorSchema).annotate({
      description: 'A list of moderators that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveChatModeratorListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModeratorListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type LiveChatModeratorListResponse = Schema.Schema.Type<
  typeof LiveChatModeratorListResponseSchema
>

export const LiveStreamContentDetailsSchema = Schema.Struct({
  closedCaptionsIngestionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ingestion URL where the closed captions of this stream are sent.',
    }),
  ),
  isReusable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. If you set this value to false, then the stream will not be reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: - A non-reusable stream can only be bound to one broadcast. - A non-reusable stream might be deleted by an automated process after the broadcast ends. - The liveStreams.list method does not list non-reusable streams if you call the method and set the mine parameter to true. The only way to use that method to retrieve the resource for a non-reusable stream is to use the id parameter to identify the stream. ',
    }),
  ),
}).annotate({ description: 'Detailed settings of a stream.' })

export type LiveStreamContentDetails = Schema.Schema.Type<typeof LiveStreamContentDetailsSchema>

export const LiveStreamSnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The stream's description. The value cannot be longer than 10000 characters.",
    }),
  ),
  isDefaultStream: Schema.optionalKey(Schema.Boolean),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the stream was created.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: "The stream's title. The value must be between 1 and 128 characters long.",
    }),
  ),
})

export type LiveStreamSnippet = Schema.Schema.Type<typeof LiveStreamSnippetSchema>

export const LiveStreamConfigurationIssueSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The long-form description of the issue and how to resolve it.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The short-form reason for this issue.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['info', 'warning', 'error']).annotate({
      description: 'How severe this issue is to the stream.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The kind of error happening.' }),
  ),
})

export type LiveStreamConfigurationIssue = Schema.Schema.Type<
  typeof LiveStreamConfigurationIssueSchema
>

export const LiveStreamHealthStatusSchema = Schema.Struct({
  configurationIssues: Schema.optionalKey(
    Schema.Array(LiveStreamConfigurationIssueSchema).annotate({
      description: 'The configurations issues on this stream',
    }),
  ),
  lastUpdateTimeSeconds: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time this status was updated (in seconds)' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['good', 'ok', 'bad', 'noData', 'revoked']).annotate({
      description: 'The status code of this stream',
    }),
  ),
})

export type LiveStreamHealthStatus = Schema.Schema.Type<typeof LiveStreamHealthStatusSchema>

export const LiveStreamStatusSchema = Schema.Struct({
  healthStatus: Schema.optionalKey(
    LiveStreamHealthStatusSchema.annotate({ description: 'The health status of the stream.' }),
  ),
  streamStatus: Schema.optionalKey(
    Schema.Literals(['created', 'ready', 'active', 'inactive', 'error']),
  ),
}).annotate({ description: 'Brief description of the live stream status.' })

export type LiveStreamStatus = Schema.Schema.Type<typeof LiveStreamStatusSchema>

export const LiveStreamSchema = Schema.Struct({
  cdn: Schema.optionalKey(
    CdnSettingsSchema.annotate({
      description:
        "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
    }),
  ),
  contentDetails: Schema.optionalKey(
    LiveStreamContentDetailsSchema.annotate({
      description:
        'The content_details object contains information about the stream, including the closed captions ingestion URL.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube assigns to uniquely identify the stream.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveStream')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
  }),
  snippet: Schema.optionalKey(
    LiveStreamSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the stream, including its channel, title, and description.',
    }),
  ),
  status: Schema.optionalKey(
    LiveStreamStatusSchema.annotate({
      description: "The status object contains information about live stream's status.",
    }),
  ),
}).annotate({ description: 'A live stream describes a live ingestion point.' })

export type LiveStream = Schema.Schema.Type<typeof LiveStreamSchema>

export const LiveStreamListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(LiveStreamSchema).annotate({
      description: 'A list of live streams that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#liveStreamListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStreamListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(PageInfoSchema),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type LiveStreamListResponse = Schema.Schema.Type<typeof LiveStreamListResponseSchema>

export const MembershipsDurationSchema = Schema.Struct({
  memberSince: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time when the user became a continuous member across all levels.',
    }),
  ),
  memberTotalDurationMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The cumulative time the user has been a member across all levels in complete months (the time is rounded down to the nearest integer).',
    }),
  ),
})

export type MembershipsDuration = Schema.Schema.Type<typeof MembershipsDurationSchema>

export const MembershipsDurationAtLevelSchema = Schema.Struct({
  level: Schema.optionalKey(Schema.String.annotate({ description: 'Pricing level ID.' })),
  memberSince: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time when the user became a continuous member for the given level.',
    }),
  ),
  memberTotalDurationMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The cumulative time the user has been a member for the given level in complete months (the time is rounded down to the nearest integer).',
    }),
  ),
})

export type MembershipsDurationAtLevel = Schema.Schema.Type<typeof MembershipsDurationAtLevelSchema>

export const MembershipsDetailsSchema = Schema.Struct({
  accessibleLevels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Ids of all levels that the user has access to. This includes the currently active level and all other levels that are included because of a higher purchase.',
    }),
  ),
  highestAccessibleLevel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the highest level that the user has access to at the moment.',
    }),
  ),
  highestAccessibleLevelDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for the highest level that the user has access to at the moment.',
    }),
  ),
  membershipsDuration: Schema.optionalKey(
    MembershipsDurationSchema.annotate({
      description:
        'Data about memberships duration without taking into consideration pricing levels.',
    }),
  ),
  membershipsDurationAtLevels: Schema.optionalKey(
    Schema.Array(MembershipsDurationAtLevelSchema).annotate({
      description: 'Data about memberships duration on particular pricing levels.',
    }),
  ),
})

export type MembershipsDetails = Schema.Schema.Type<typeof MembershipsDetailsSchema>

export const MemberSnippetSchema = Schema.Struct({
  creatorChannelId: Schema.optionalKey(
    Schema.String.annotate({ description: "The id of the channel that's offering memberships." }),
  ),
  memberDetails: Schema.optionalKey(
    ChannelProfileDetailsSchema.annotate({ description: 'Details about the member.' }),
  ),
  membershipsDetails: Schema.optionalKey(
    MembershipsDetailsSchema.annotate({ description: "Details about the user's membership." }),
  ),
})

export type MemberSnippet = Schema.Schema.Type<typeof MemberSnippetSchema>

export const MemberSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('youtube#member'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#member".',
  }),
  snippet: Schema.optionalKey(
    MemberSnippetSchema.annotate({
      description: 'The snippet object contains basic details about the member.',
    }),
  ),
}).annotate({
  description:
    'A *member* resource represents a member for a YouTube channel. A member provides recurring monetary support to a creator and receives special benefits.',
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MemberListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(MemberSchema).annotate({
      description: 'A list of members that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#memberListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#memberListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(PageInfoSchema),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type MemberListResponse = Schema.Schema.Type<typeof MemberListResponseSchema>

export const MembershipsLevelSnippetSchema = Schema.Struct({
  creatorChannelId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the channel that's offering channel memberships.",
    }),
  ),
  levelDetails: Schema.optionalKey(
    LevelDetailsSchema.annotate({ description: 'Details about the pricing level.' }),
  ),
})

export type MembershipsLevelSnippet = Schema.Schema.Type<typeof MembershipsLevelSnippetSchema>

export const MembershipsLevelSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube assigns to uniquely identify the memberships level.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#membershipsLevel')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
  }),
  snippet: Schema.optionalKey(
    MembershipsLevelSnippetSchema.annotate({
      description: 'The snippet object contains basic details about the level.',
    }),
  ),
}).annotate({
  description:
    'A *membershipsLevel* resource represents an offer made by YouTube creators for their fans. Users can become members of the channel by joining one of the available levels. They will provide recurring monetary support and receives special benefits.',
})

export type MembershipsLevel = Schema.Schema.Type<typeof MembershipsLevelSchema>

export const MembershipsLevelListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(MembershipsLevelSchema).annotate({
      description: 'A list of pricing levels offered by a creator to the fans.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#membershipsLevelListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type MembershipsLevelListResponse = Schema.Schema.Type<
  typeof MembershipsLevelListResponseSchema
>

export const PlaylistContentDetailsSchema = Schema.Struct({
  itemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The number of videos in the playlist.',
    }),
  ),
})

export type PlaylistContentDetails = Schema.Schema.Type<typeof PlaylistContentDetailsSchema>

export const PlaylistLocalizationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The localized strings for playlist's description." }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: "The localized strings for playlist's title." }),
  ),
}).annotate({ description: 'Playlist localization setting' })

export type PlaylistLocalization = Schema.Schema.Type<typeof PlaylistLocalizationSchema>

export const PlaylistPlayerSchema = Schema.Struct({
  embedHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An <iframe> tag that embeds a player that will play the playlist.',
    }),
  ),
})

export type PlaylistPlayer = Schema.Schema.Type<typeof PlaylistPlayerSchema>

export const PlaylistSnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the channel that published the playlist.',
    }),
  ),
  channelTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The channel title of the channel that the video belongs to.',
    }),
  ),
  defaultLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The language of the playlist's default title and description.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The playlist's description." }),
  ),
  localized: Schema.optionalKey(
    PlaylistLocalizationSchema.annotate({
      description: 'Localized title and description, read-only.',
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the playlist was created.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Keyword tags associated with the playlist.',
      jsonSchemaDeprecated: true,
    }),
  ),
  thumbnailVideoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.',
    }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the playlist. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The playlist's title." })),
}).annotate({
  description: 'Basic details about a playlist, including title, description and thumbnails.',
})

export type PlaylistSnippet = Schema.Schema.Type<typeof PlaylistSnippetSchema>

export const PlaylistStatusSchema = Schema.Struct({
  privacyStatus: Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private']).annotate({
      description: "The playlist's privacy status.",
    }),
  ),
})

export type PlaylistStatus = Schema.Schema.Type<typeof PlaylistStatusSchema>

export const PlaylistSchema = Schema.Struct({
  contentDetails: Schema.optionalKey(
    PlaylistContentDetailsSchema.annotate({
      description: 'The contentDetails object contains information like video count.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the playlist.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('youtube#playlist'))).annotate(
    {
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
    },
  ),
  localizations: Schema.optionalKey(
    Schema.Record(Schema.String, PlaylistLocalizationSchema).annotate({
      description: 'Localizations for different languages',
    }),
  ),
  player: Schema.optionalKey(
    PlaylistPlayerSchema.annotate({
      description:
        'The player object contains information that you would use to play the playlist in an embedded player.',
    }),
  ),
  snippet: Schema.optionalKey(
    PlaylistSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the playlist, such as its title and description.',
    }),
  ),
  status: Schema.optionalKey(
    PlaylistStatusSchema.annotate({
      description: 'The status object contains status information for the playlist.',
    }),
  ),
}).annotate({
  description:
    "A *playlist* resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. A playlist can contain up to 200 videos, and YouTube does not limit the number of playlists that each user creates. By default, playlists are publicly visible to other users, but playlists can be public or private. YouTube also uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods.",
})

export type Playlist = Schema.Schema.Type<typeof PlaylistSchema>

export const PlaylistImageSnippetSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The image height.' }),
  ),
  playlistId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Playlist ID of the playlist this image is associated with.',
    }),
  ),
  type: Schema.optionalKey(Schema.Literal('hero').annotate({ description: 'The image type.' })),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The image width.' }),
  ),
}).annotate({
  description:
    "A *playlistImage* resource identifies another resource, such as a image, that is associated with a playlist. In addition, the playlistImage resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistImages.list method to retrieve image data for any of those playlists. You can also add or remove images from those lists by calling the playlistImages.insert and playlistImages.delete methods.",
})

export type PlaylistImageSnippet = Schema.Schema.Type<typeof PlaylistImageSnippetSchema>

export const PlaylistImageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies this resource (playlist id and image type).',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#playlistImage')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
  }),
  snippet: Schema.optionalKey(PlaylistImageSnippetSchema),
})

export type PlaylistImage = Schema.Schema.Type<typeof PlaylistImageSchema>

export const PlaylistImageListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(PlaylistImageSchema)),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#playlistImageListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImageListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
})

export type PlaylistImageListResponse = Schema.Schema.Type<typeof PlaylistImageListResponseSchema>

export const PlaylistItemContentDetailsSchema = Schema.Struct({
  endAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time, measured in seconds from the start of the video, when the video should stop playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) By default, assume that the video.endTime is the end of the video.',
      jsonSchemaDeprecated: true,
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user-generated note for this item.' }),
  ),
  startAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time, measured in seconds from the start of the video, when the video should start playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) The default value is 0.',
      jsonSchemaDeprecated: true,
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify a video. To retrieve the video resource, set the id query parameter to this value in your API request.',
    }),
  ),
  videoPublishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the video was published to YouTube.' }),
  ),
})

export type PlaylistItemContentDetails = Schema.Schema.Type<typeof PlaylistItemContentDetailsSchema>

export const PlaylistItemSnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the user that added the item to the playlist.',
    }),
  ),
  channelTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel title for the channel that the playlist item belongs to.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's description." }),
  ),
  playlistId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify thGe playlist that the playlist item is in.',
    }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'The order in which the item appears in the playlist. The value uses a zero-based index, so the first item has a position of 0, the second item has a position of 1, and so forth.',
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the item was added to the playlist.' }),
  ),
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The id object contains information that can be used to uniquely identify the resource that is included in the playlist as the playlist item.',
    }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the playlist item. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The item's title." })),
  videoOwnerChannelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Channel id for the channel this video belongs to.' }),
  ),
  videoOwnerChannelTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Channel title for the channel this video belongs to.' }),
  ),
}).annotate({
  description:
    'Basic details about a playlist, including title, description and thumbnails. Basic details of a YouTube Playlist item provided by the author. Next ID: 15',
})

export type PlaylistItemSnippet = Schema.Schema.Type<typeof PlaylistItemSnippetSchema>

export const PlaylistItemStatusSchema = Schema.Struct({
  privacyStatus: Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private']).annotate({
      description: "This resource's privacy status.",
    }),
  ),
}).annotate({ description: "Information about the playlist item's privacy status." })

export type PlaylistItemStatus = Schema.Schema.Type<typeof PlaylistItemStatusSchema>

export const PlaylistItemSchema = Schema.Struct({
  contentDetails: Schema.optionalKey(
    PlaylistItemContentDetailsSchema.annotate({
      description:
        'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the playlist item.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#playlistItem')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
  }),
  snippet: Schema.optionalKey(
    PlaylistItemSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
    }),
  ),
  status: Schema.optionalKey(
    PlaylistItemStatusSchema.annotate({
      description:
        "The status object contains information about the playlist item's privacy status.",
    }),
  ),
}).annotate({
  description:
    "A *playlistItem* resource identifies another resource, such as a video, that is included in a playlist. In addition, the playlistItem resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods. For example, if a user gives a positive rating to a video, you would insert that video into the liked videos playlist for that user's channel.",
})

export type PlaylistItem = Schema.Schema.Type<typeof PlaylistItemSchema>

export const PlaylistItemListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(PlaylistItemSchema).annotate({
      description: 'A list of playlist items that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#playlistItemListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItemListResponse". Etag of this resource.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(TokenPaginationSchema),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The visitorId identifies the visitor.' }),
  ),
})

export type PlaylistItemListResponse = Schema.Schema.Type<typeof PlaylistItemListResponseSchema>

export const PlaylistListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(PlaylistSchema).annotate({
      description: 'A list of playlists that match the request criteria',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#playlistListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type PlaylistListResponse = Schema.Schema.Type<typeof PlaylistListResponseSchema>

export const SearchResultSnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that YouTube uses to uniquely identify the channel that published the resource that the search result identifies.',
    }),
  ),
  channelTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the channel that published the resource that the search result identifies.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the search result.' }),
  ),
  liveBroadcastContent: Schema.optionalKey(
    Schema.Literals(['none', 'upcoming', 'live', 'completed']).annotate({
      description:
        'It indicates if the resource (video or channel) has upcoming/active live broadcast content. Or it\'s "none" if there is not any upcoming/active live broadcasts.',
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The creation date and time of the resource that the search result identifies.',
    }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the search result. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the search result.' }),
  ),
}).annotate({
  description:
    'Basic details about a search result, including title, description and thumbnails of the item referenced by the search result.',
})

export type SearchResultSnippet = Schema.Schema.Type<typeof SearchResultSnippetSchema>

export const SearchResultSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The id object contains information that can be used to uniquely identify the resource that matches the search request.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#searchResult')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#searchResult".',
  }),
  snippet: Schema.optionalKey(
    SearchResultSnippetSchema.annotate({
      description:
        "The snippet object contains basic details about a search result, such as its title or description. For example, if the search result is a video, then the title will be the video's title and the description will be the video's description.",
    }),
  ),
}).annotate({
  description:
    'A search result contains information about a YouTube video, channel, or playlist that matches the search parameters specified in an API request. While a search result points to a uniquely identifiable resource, like a video, it does not have its own persistent data.',
})

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const SearchListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(SearchResultSchema).annotate({
      description: 'Pagination information for token pagination.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#searchListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#searchListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  regionCode: Schema.optionalKey(Schema.String),
  tokenPagination: Schema.optionalKey(TokenPaginationSchema),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The visitorId identifies the visitor.' }),
  ),
})

export type SearchListResponse = Schema.Schema.Type<typeof SearchListResponseSchema>

export const SubscriptionContentDetailsSchema = Schema.Struct({
  activityType: Schema.optionalKey(
    Schema.Literals(['subscriptionActivityTypeUnspecified', 'all', 'uploads']).annotate({
      description: 'The type of activity this subscription is for (only uploads, everything).',
    }),
  ),
  newItemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The number of new items in the subscription since its content was last read.',
    }),
  ),
  totalItemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The approximate number of items that the subscription points to.',
    }),
  ),
}).annotate({ description: 'Details about the content to witch a subscription refers.' })

export type SubscriptionContentDetails = Schema.Schema.Type<typeof SubscriptionContentDetailsSchema>

export const SubscriptionSnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID that YouTube uses to uniquely identify the subscriber's channel.",
    }),
  ),
  channelTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel title for the channel that the subscription belongs to.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The subscription's details." }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time that the subscription was created.' }),
  ),
  resourceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The id object contains information about the channel that the user subscribed to.',
    }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The subscription's title." })),
}).annotate({
  description:
    'Basic details about a subscription, including title, description and thumbnails of the subscribed item.',
})

export type SubscriptionSnippet = Schema.Schema.Type<typeof SubscriptionSnippetSchema>

export const SubscriptionSubscriberSnippetSchema = Schema.Struct({
  channelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The channel ID of the subscriber.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the subscriber.' }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({ description: 'Thumbnails for this subscriber.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the subscriber.' }),
  ),
}).annotate({
  description:
    "Basic details about a subscription's subscriber including title, description, channel ID and thumbnails.",
})

export type SubscriptionSubscriberSnippet = Schema.Schema.Type<
  typeof SubscriptionSubscriberSnippetSchema
>

export const SubscriptionSchema = Schema.Struct({
  contentDetails: Schema.optionalKey(
    SubscriptionContentDetailsSchema.annotate({
      description: 'The contentDetails object contains basic statistics about the subscription.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the subscription.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#subscription')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
  }),
  snippet: Schema.optionalKey(
    SubscriptionSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
    }),
  ),
  subscriberSnippet: Schema.optionalKey(
    SubscriptionSubscriberSnippetSchema.annotate({
      description: 'The subscriberSnippet object contains basic details about the subscriber.',
    }),
  ),
}).annotate({
  description:
    'A *subscription* resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.',
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description: 'A list of subscriptions that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#subscriptionListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#subscriptionListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(PageInfoSchema),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type SubscriptionListResponse = Schema.Schema.Type<typeof SubscriptionListResponseSchema>

export const SuperChatEventSnippetSchema = Schema.Struct({
  amountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The purchase amount, in micros of the purchase currency. e.g., 1 is represented as 1000000.',
    }),
  ),
  channelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Channel id where the event occurred.' }),
  ),
  commentText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text contents of the comment left by the user.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the event occurred.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency in which the purchase was made. ISO 4217.',
    }),
  ),
  displayString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A rendered string that displays the purchase amount and currency (e.g., "$1.00"). The string is rendered for the given language.',
    }),
  ),
  isSuperStickerEvent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this event is a Super Sticker event.' }),
  ),
  messageType: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'The tier for the paid message, which is based on the amount of money spent to purchase the message.',
    }),
  ),
  superStickerMetadata: Schema.optionalKey(
    SuperStickerMetadataSchema.annotate({
      description:
        'If this event is a Super Sticker event, this field will contain metadata about the Super Sticker.',
    }),
  ),
  supporterDetails: Schema.optionalKey(
    ChannelProfileDetailsSchema.annotate({ description: 'Details about the supporter.' }),
  ),
})

export type SuperChatEventSnippet = Schema.Schema.Type<typeof SuperChatEventSnippetSchema>

export const SuperChatEventSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube assigns to uniquely identify the Super Chat event.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#superChatEvent')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEvent"`.',
  }),
  snippet: Schema.optionalKey(
    SuperChatEventSnippetSchema.annotate({
      description: 'The `snippet` object contains basic details about the Super Chat event.',
    }),
  ),
}).annotate({
  description:
    'A `__superChatEvent__` resource represents a Super Chat purchase on a YouTube channel.',
})

export type SuperChatEvent = Schema.Schema.Type<typeof SuperChatEventSchema>

export const SuperChatEventListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(SuperChatEventSchema).annotate({
      description: 'A list of Super Chat purchases that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#superChatEventListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#superChatEventListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(PageInfoSchema),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type SuperChatEventListResponse = Schema.Schema.Type<typeof SuperChatEventListResponseSchema>

export const TestItemTestItemSnippetSchema = Schema.Struct({})

export type TestItemTestItemSnippet = Schema.Schema.Type<typeof TestItemTestItemSnippetSchema>

export const TestItemSchema = Schema.Struct({
  featuredPart: Schema.optionalKey(Schema.Boolean),
  gaia: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  snippet: Schema.optionalKey(TestItemTestItemSnippetSchema),
})

export type TestItem = Schema.Schema.Type<typeof TestItemSchema>

export const ThirdPartyLinkSnippetSchema = Schema.Struct({
  channelToStoreLink: Schema.optionalKey(
    ChannelToStoreLinkDetailsSchema.annotate({
      description:
        'Information specific to a link between a channel and a store on a merchandising platform.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['linkUnspecified', 'channelToStoreLink']).annotate({
      description: 'Type of the link named after the entities that are being linked.',
    }),
  ),
}).annotate({
  description:
    'Basic information about a third party account link, including its type and type-specific information.',
})

export type ThirdPartyLinkSnippet = Schema.Schema.Type<typeof ThirdPartyLinkSnippetSchema>

export const ThirdPartyLinkStatusSchema = Schema.Struct({
  linkStatus: Schema.optionalKey(Schema.Literals(['unknown', 'failed', 'pending', 'linked'])),
}).annotate({
  description:
    'The third-party link status object contains information about the status of the link.',
})

export type ThirdPartyLinkStatus = Schema.Schema.Type<typeof ThirdPartyLinkStatusSchema>

export const ThirdPartyLinkSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#thirdPartyLink')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
  }),
  linkingToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
    }),
  ),
  snippet: Schema.optionalKey(
    ThirdPartyLinkSnippetSchema.annotate({
      description: 'The snippet object contains basic details about the third- party account link.',
    }),
  ),
  status: Schema.optionalKey(
    ThirdPartyLinkStatusSchema.annotate({
      description: 'The status object contains information about the status of the link.',
    }),
  ),
}).annotate({
  description:
    'A *third party account link* resource represents a link between a YouTube account or a channel and an account on a third-party service.',
})

export type ThirdPartyLink = Schema.Schema.Type<typeof ThirdPartyLinkSchema>

export const ThirdPartyLinkListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  items: Schema.optionalKey(Schema.Array(ThirdPartyLinkSchema)),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#thirdPartyLinkListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLinkListResponse".',
  }),
})

export type ThirdPartyLinkListResponse = Schema.Schema.Type<typeof ThirdPartyLinkListResponseSchema>

export const ThumbnailSetResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ThumbnailDetailsSchema).annotate({ description: 'A list of thumbnails.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#thumbnailSetResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#thumbnailSetResponse".',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type ThumbnailSetResponse = Schema.Schema.Type<typeof ThumbnailSetResponseSchema>

export const VideoAgeGatingSchema = Schema.Struct({
  alcoholContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.',
    }),
  ),
  restricted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
    }),
  ),
  videoGameRating: Schema.optionalKey(
    Schema.Literals(['anyone', 'm15Plus', 'm16Plus', 'm17Plus']).annotate({
      description: 'Video game rating, if any.',
    }),
  ),
})

export type VideoAgeGating = Schema.Schema.Type<typeof VideoAgeGatingSchema>

export const VideoContentDetailsRegionRestrictionSchema = Schema.Struct({
  allowed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.',
    }),
  ),
  blocked: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.',
    }),
  ),
}).annotate({ description: 'DEPRECATED Region restriction of the video.' })

export type VideoContentDetailsRegionRestriction = Schema.Schema.Type<
  typeof VideoContentDetailsRegionRestrictionSchema
>

export const VideoContentDetailsSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.Literals(['true', 'false']).annotate({
      description: 'The value of captions indicates whether the video has captions or not.',
    }),
  ),
  contentRating: Schema.optionalKey(
    ContentRatingSchema.annotate({
      description: 'Specifies the ratings that the video received under various rating schemes.',
    }),
  ),
  countryRestriction: Schema.optionalKey(
    AccessPolicySchema.annotate({
      description:
        'The countryRestriction object contains information about the countries where a video is (or is not) viewable.',
    }),
  ),
  definition: Schema.optionalKey(
    Schema.Literals(['sd', 'hd']).annotate({
      description:
        'The value of definition indicates whether the video is available in high definition or only in standard definition.',
    }),
  ),
  dimension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of dimension indicates whether the video is available in 3D or in 2D.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The length of the video. The tag value is an ISO 8601 duration in the format PT#M#S, in which the letters PT indicate that the value specifies a period of time, and the letters M and S refer to length in minutes and seconds, respectively. The # characters preceding the M and S letters are both integers that specify the number of minutes (or seconds) of the video. For example, a value of PT15M51S indicates that the video is 15 minutes and 51 seconds long.',
    }),
  ),
  hasCustomThumbnail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.',
    }),
  ),
  licensedContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The value of is_license_content indicates whether the video is licensed content.',
    }),
  ),
  projection: Schema.optionalKey(
    Schema.Literals(['rectangular', '360']).annotate({
      description: 'Specifies the projection format of the video.',
    }),
  ),
  regionRestriction: Schema.optionalKey(
    VideoContentDetailsRegionRestrictionSchema.annotate({
      description:
        'The regionRestriction object contains information about the countries where a video is (or is not) viewable. The object will contain either the contentDetails.regionRestriction.allowed property or the contentDetails.regionRestriction.blocked property.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'Details about the content of a YouTube Video.' })

export type VideoContentDetails = Schema.Schema.Type<typeof VideoContentDetailsSchema>

export const VideoFileDetailsAudioStreamSchema = Schema.Struct({
  bitrateBps: Schema.optionalKey(
    Schema.String.annotate({ description: "The audio stream's bitrate, in bits per second." }),
  ),
  channelCount: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The number of audio channels that the stream contains.',
    }),
  ),
  codec: Schema.optionalKey(
    Schema.String.annotate({ description: 'The audio codec that the stream uses.' }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
    }),
  ),
}).annotate({ description: 'Information about an audio stream.' })

export type VideoFileDetailsAudioStream = Schema.Schema.Type<
  typeof VideoFileDetailsAudioStreamSchema
>

export const VideoFileDetailsVideoStreamSchema = Schema.Struct({
  aspectRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
    }),
  ),
  bitrateBps: Schema.optionalKey(
    Schema.String.annotate({ description: "The video stream's bitrate, in bits per second." }),
  ),
  codec: Schema.optionalKey(
    Schema.String.annotate({ description: 'The video codec that the stream uses.' }),
  ),
  frameRateFps: Schema.optionalKey(
    Schema.Number.annotate({ description: "The video stream's frame rate, in frames per second." }),
  ),
  heightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: "The encoded video content's height in pixels.",
    }),
  ),
  rotation: Schema.optionalKey(
    Schema.Literals(['none', 'clockwise', 'upsideDown', 'counterClockwise', 'other']).annotate({
      description:
        'The amount that YouTube needs to rotate the original source content to properly display the video.',
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
    }),
  ),
  widthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as width_pixels / height_pixels.",
    }),
  ),
}).annotate({ description: 'Information about a video stream.' })

export type VideoFileDetailsVideoStream = Schema.Schema.Type<
  typeof VideoFileDetailsVideoStreamSchema
>

export const VideoFileDetailsSchema = Schema.Struct({
  audioStreams: Schema.optionalKey(
    Schema.Array(VideoFileDetailsAudioStreamSchema).annotate({
      description:
        'A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.',
    }),
  ),
  bitrateBps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The uploaded video file's combined (video and audio) bitrate in bits per second.",
    }),
  ),
  container: Schema.optionalKey(
    Schema.String.annotate({ description: "The uploaded video file's container format." }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time when the uploaded video file was created. The value is specified in ISO 8601 format. Currently, the following ISO 8601 formats are supported: - Date only: YYYY-MM-DD - Naive time: YYYY-MM-DDTHH:MM:SS - Time with timezone: YYYY-MM-DDTHH:MM:SS+HH:MM ',
    }),
  ),
  durationMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'The length of the uploaded video in milliseconds.' }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
    }),
  ),
  fileSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
    }),
  ),
  fileType: Schema.optionalKey(
    Schema.Literals([
      'video',
      'audio',
      'image',
      'archive',
      'document',
      'project',
      'other',
    ]).annotate({
      description:
        "The uploaded file's type as detected by YouTube's video processing engine. Currently, YouTube only processes video files, but this field is present whether a video file or another type of file was uploaded.",
    }),
  ),
  videoStreams: Schema.optionalKey(
    Schema.Array(VideoFileDetailsVideoStreamSchema).annotate({
      description:
        'A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.',
    }),
  ),
}).annotate({
  description:
    'Describes original video file properties, including technical details about audio and video streams, but also metadata information like content length, digitization time, or geotagging information.',
})

export type VideoFileDetails = Schema.Schema.Type<typeof VideoFileDetailsSchema>

export const VideoLiveStreamingDetailsSchema = Schema.Struct({
  activeLiveChatId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the currently active live chat attached to this video. This field is filled only if the video is a currently live broadcast that has live chat. Once the broadcast transitions to complete this field will be removed and the live chat closed down. For persistent broadcasts that live chat id will no longer be tied to this video but rather to the new video being displayed at the persistent page.',
    }),
  ),
  actualEndTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time that the broadcast actually ended. This value will not be available until the broadcast is over.',
    }),
  ),
  actualStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time that the broadcast actually started. This value will not be available until the broadcast begins.',
    }),
  ),
  concurrentViewers: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
    }),
  ),
  scheduledEndTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to contiue indefinitely.',
    }),
  ),
  scheduledStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time that the broadcast is scheduled to begin.' }),
  ),
}).annotate({ description: 'Details about the live streaming metadata.' })

export type VideoLiveStreamingDetails = Schema.Schema.Type<typeof VideoLiveStreamingDetailsSchema>

export const VideoLocalizationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Localized version of the video's description." }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: "Localized version of the video's title." }),
  ),
}).annotate({ description: 'Localized versions of certain video properties (e.g. title).' })

export type VideoLocalization = Schema.Schema.Type<typeof VideoLocalizationSchema>

export const VideoMonetizationDetailsSchema = Schema.Struct({
  access: Schema.optionalKey(
    AccessPolicySchema.annotate({
      description: 'The value of access indicates whether the video can be monetized or not.',
    }),
  ),
}).annotate({ description: 'Details about monetization of a YouTube Video.' })

export type VideoMonetizationDetails = Schema.Schema.Type<typeof VideoMonetizationDetailsSchema>

export const VideoPlayerSchema = Schema.Struct({
  embedHeight: Schema.optionalKey(Schema.String),
  embedHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An <iframe> tag that embeds a player that will play the video.',
    }),
  ),
  embedWidth: Schema.optionalKey(Schema.String.annotate({ description: 'The embed width' })),
}).annotate({ description: 'Player to be used for a video playback.' })

export type VideoPlayer = Schema.Schema.Type<typeof VideoPlayerSchema>

export const VideoProcessingDetailsProcessingProgressSchema = Schema.Struct({
  partsProcessed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating: 100 * parts_processed / parts_total Note that since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, it is possible that the calculated progress could periodically decrease while YouTube processes a video.',
    }),
  ),
  partsTotal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.',
    }),
  ),
  timeLeftMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An estimate of the amount of time, in millseconds, that YouTube needs to finish processing the video.',
    }),
  ),
}).annotate({ description: 'Video processing progress and completion time estimate.' })

export type VideoProcessingDetailsProcessingProgress = Schema.Schema.Type<
  typeof VideoProcessingDetailsProcessingProgressSchema
>

export const VideoProcessingDetailsSchema = Schema.Struct({
  editorSuggestionsAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.',
    }),
  ),
  fileDetailsAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This value indicates whether file details are available for the uploaded video. You can retrieve a video's file details by requesting the fileDetails part in your videos.list() request.",
    }),
  ),
  processingFailureReason: Schema.optionalKey(
    Schema.Literals(['uploadFailed', 'transcodeFailed', 'streamingFailed', 'other']).annotate({
      description:
        "The reason that YouTube failed to process the video. This property will only have a value if the processingStatus property's value is failed.",
    }),
  ),
  processingIssuesAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This value indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the the video, warnings that explain video processing problems, or errors that cause video processing problems. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
    }),
  ),
  processingProgress: Schema.optionalKey(
    VideoProcessingDetailsProcessingProgressSchema.annotate({
      description:
        "The processingProgress object contains information about the progress YouTube has made in processing the video. The values are really only relevant if the video's processing status is processing.",
    }),
  ),
  processingStatus: Schema.optionalKey(
    Schema.Literals(['processing', 'succeeded', 'failed', 'terminated']).annotate({
      description:
        "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
    }),
  ),
  tagSuggestionsAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This value indicates whether keyword (tag) suggestions are available for the video. Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
    }),
  ),
  thumbnailsAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value indicates whether thumbnail images have been generated for the video.',
    }),
  ),
}).annotate({
  description:
    'Describes processing status and progress and availability of some other Video resource parts.',
})

export type VideoProcessingDetails = Schema.Schema.Type<typeof VideoProcessingDetailsSchema>

export const VideoProjectDetailsSchema = Schema.Struct({}).annotate({
  description:
    'DEPRECATED. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
})

export type VideoProjectDetails = Schema.Schema.Type<typeof VideoProjectDetailsSchema>

export const VideoRecordingDetailsSchema = Schema.Struct({
  location: Schema.optionalKey(
    GeoPointSchema.annotate({
      description: 'The geolocation information associated with the video.',
    }),
  ),
  locationDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text description of the location where the video was recorded.',
    }),
  ),
  recordingDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the video was recorded.' }),
  ),
}).annotate({ description: 'Recording information associated with the video.' })

export type VideoRecordingDetails = Schema.Schema.Type<typeof VideoRecordingDetailsSchema>

export const VideoSnippetSchema = Schema.Struct({
  categoryId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The YouTube video category associated with the video.',
    }),
  ),
  channelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID that YouTube uses to uniquely identify the channel that the video was uploaded to.',
    }),
  ),
  channelTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel title for the channel that the video belongs to.',
    }),
  ),
  defaultAudioLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The default_audio_language property specifies the language spoken in the video's default audio track.",
    }),
  ),
  defaultLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language of the videos's default snippet." }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The video's description. @mutable youtube.videos.insert youtube.videos.update",
    }),
  ),
  liveBroadcastContent: Schema.optionalKey(
    Schema.Literals(['none', 'upcoming', 'live', 'completed']).annotate({
      description:
        'Indicates if the video is an upcoming/active live broadcast. Or it\'s "none" if the video is not an upcoming/active live broadcast.',
    }),
  ),
  localized: Schema.optionalKey(
    VideoLocalizationSchema.annotate({
      description:
        'Localized snippet selected with the hl parameter. If no such localization exists, this field is populated with the default snippet. (Read-only)',
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the video was uploaded.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of keyword tags associated with the video. Tags may contain spaces.',
    }),
  ),
  thumbnails: Schema.optionalKey(
    ThumbnailDetailsSchema.annotate({
      description:
        'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: "The video's title. @mutable youtube.videos.insert youtube.videos.update",
    }),
  ),
}).annotate({
  description:
    'Basic details about a video, including title, description, uploader, thumbnails and category.',
})

export type VideoSnippet = Schema.Schema.Type<typeof VideoSnippetSchema>

export const VideoStatisticsSchema = Schema.Struct({
  commentCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of comments for the video.' }),
  ),
  dislikeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of users who have indicated that they disliked the video by giving it a negative rating.',
    }),
  ),
  favoriteCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of users who currently have the video marked as a favorite video.',
      jsonSchemaDeprecated: true,
    }),
  ),
  likeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of users who have indicated that they liked the video by giving it a positive rating.',
    }),
  ),
  viewCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of times the video has been viewed.' }),
  ),
}).annotate({
  description:
    'Statistics about the video, such as the number of times the video was viewed or liked.',
})

export type VideoStatistics = Schema.Schema.Type<typeof VideoStatisticsSchema>

export const VideoStatusSchema = Schema.Struct({
  embeddable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This value indicates if the video can be embedded on another website. @mutable youtube.videos.insert youtube.videos.update',
    }),
  ),
  failureReason: Schema.optionalKey(
    Schema.Literals([
      'conversion',
      'invalidFile',
      'emptyFile',
      'tooSmall',
      'codec',
      'uploadAborted',
    ]).annotate({
      description:
        'This value explains why a video failed to upload. This property is only present if the uploadStatus property indicates that the upload failed.',
    }),
  ),
  license: Schema.optionalKey(
    Schema.Literals(['youtube', 'creativeCommon']).annotate({
      description: "The video's license. @mutable youtube.videos.insert youtube.videos.update",
    }),
  ),
  madeForKids: Schema.optionalKey(Schema.Boolean),
  privacyStatus: Schema.optionalKey(
    Schema.Literals(['public', 'unlisted', 'private']).annotate({
      description: "The video's privacy status.",
    }),
  ),
  publicStatsViewable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This value indicates if the extended video statistics on the watch page can be viewed by everyone. Note that the view count, likes, etc will still be visible if this is disabled. @mutable youtube.videos.insert youtube.videos.update',
    }),
  ),
  publishAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..',
    }),
  ),
  rejectionReason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'This value explains why YouTube rejected an uploaded video. This property is only present if the uploadStatus property indicates that the upload was rejected.',
    }),
  ),
  selfDeclaredMadeForKids: Schema.optionalKey(Schema.Boolean),
  uploadStatus: Schema.optionalKey(
    Schema.Literals(['uploaded', 'processed', 'failed', 'rejected', 'deleted']).annotate({
      description: 'The status of the uploaded video.',
    }),
  ),
}).annotate({
  description: 'Basic details about a video category, such as its localized title. Next Id: 18',
})

export type VideoStatus = Schema.Schema.Type<typeof VideoStatusSchema>

export const VideoSuggestionsTagSuggestionSchema = Schema.Struct({
  categoryRestricts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of video categories for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The keyword tag suggested for the video.' }),
  ),
}).annotate({ description: "A single tag suggestion with it's relevance information." })

export type VideoSuggestionsTagSuggestion = Schema.Schema.Type<
  typeof VideoSuggestionsTagSuggestionSchema
>

export const VideoSuggestionsSchema = Schema.Struct({
  editorSuggestions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['videoAutoLevels', 'videoStabilize', 'videoCrop', 'audioQuietAudioSwap']),
    ).annotate({
      description:
        'A list of video editing operations that might improve the video quality or playback experience of the uploaded video.',
    }),
  ),
  processingErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'audioFile',
        'imageFile',
        'projectFile',
        'notAVideoFile',
        'docFile',
        'archiveFile',
        'unsupportedSpatialAudioLayout',
      ]),
    ).annotate({
      description:
        "A list of errors that will prevent YouTube from successfully processing the uploaded video video. These errors indicate that, regardless of the video's current processing status, eventually, that status will almost certainly be failed.",
    }),
  ),
  processingHints: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'nonStreamableMov',
        'sendBestQualityVideo',
        'sphericalVideo',
        'spatialAudio',
        'vrVideo',
        'hdrVideo',
      ]),
    ).annotate({
      description: "A list of suggestions that may improve YouTube's ability to process the video.",
    }),
  ),
  processingWarnings: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'A list of reasons why YouTube may have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube actually processes the uploaded video file. In addition, they identify issues that are unlikely to cause the video processing to fail but that might cause problems such as sync issues, video artifacts, or a missing audio track.',
    }),
  ),
  tagSuggestions: Schema.optionalKey(
    Schema.Array(VideoSuggestionsTagSuggestionSchema).annotate({
      description:
        "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
    }),
  ),
}).annotate({
  description:
    'Specifies suggestions on how to improve video content, including encoding hints, tag suggestions, and editor suggestions.',
})

export type VideoSuggestions = Schema.Schema.Type<typeof VideoSuggestionsSchema>

export const VideoTopicDetailsSchema = Schema.Struct({
  relevantTopicIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Similar to topic_id, except that these topics are merely relevant to the video. These are topics that may be mentioned in, or appear in the video. You can retrieve information about each topic using Freebase Topic API.',
    }),
  ),
  topicCategories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of Wikipedia URLs that provide a high-level description of the video's content.",
    }),
  ),
  topicIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of Freebase topic IDs that are centrally associated with the video. These are topics that are centrally featured in the video, and it can be said that the video is mainly about each of these. You can retrieve information about each topic using the < a href="http://wiki.freebase.com/wiki/Topic_API">Freebase Topic API.',
    }),
  ),
}).annotate({ description: 'Freebase topic information related to the video.' })

export type VideoTopicDetails = Schema.Schema.Type<typeof VideoTopicDetailsSchema>

export const VideoSchema = Schema.Struct({
  ageGating: Schema.optionalKey(
    VideoAgeGatingSchema.annotate({
      description:
        'Age restriction details related to a video. This data can only be retrieved by the video owner.',
    }),
  ),
  contentDetails: Schema.optionalKey(
    VideoContentDetailsSchema.annotate({
      description:
        'The contentDetails object contains information about the video content, including the length of the video and its aspect ratio.',
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  fileDetails: Schema.optionalKey(
    VideoFileDetailsSchema.annotate({
      description:
        "The fileDetails object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the video.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('youtube#video'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
  }),
  liveStreamingDetails: Schema.optionalKey(
    VideoLiveStreamingDetailsSchema.annotate({
      description:
        'The liveStreamingDetails object contains metadata about a live video broadcast. The object will only be present in a video resource if the video is an upcoming, live, or completed live broadcast.',
    }),
  ),
  localizations: Schema.optionalKey(
    Schema.Record(Schema.String, VideoLocalizationSchema).annotate({
      description:
        'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
    }),
  ),
  monetizationDetails: Schema.optionalKey(
    VideoMonetizationDetailsSchema.annotate({
      description:
        'The monetizationDetails object encapsulates information about the monetization status of the video.',
    }),
  ),
  player: Schema.optionalKey(
    VideoPlayerSchema.annotate({
      description:
        'The player object contains information that you would use to play the video in an embedded player.',
    }),
  ),
  processingDetails: Schema.optionalKey(
    VideoProcessingDetailsSchema.annotate({
      description:
        "The processingDetails object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the current processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The processingProgress object is designed to be polled so that the video uploaded can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
    }),
  ),
  projectDetails: Schema.optionalKey(
    VideoProjectDetailsSchema.annotate({
      description:
        'The projectDetails object contains information about the project specific video metadata. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
      jsonSchemaDeprecated: true,
    }),
  ),
  recordingDetails: Schema.optionalKey(
    VideoRecordingDetailsSchema.annotate({
      description:
        'The recordingDetails object encapsulates information about the location, date and address where the video was recorded.',
    }),
  ),
  snippet: Schema.optionalKey(
    VideoSnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the video, such as its title, description, and category.',
    }),
  ),
  statistics: Schema.optionalKey(
    VideoStatisticsSchema.annotate({
      description: 'The statistics object contains statistics about the video.',
    }),
  ),
  status: Schema.optionalKey(
    VideoStatusSchema.annotate({
      description:
        "The status object contains information about the video's uploading, processing, and privacy statuses.",
    }),
  ),
  suggestions: Schema.optionalKey(
    VideoSuggestionsSchema.annotate({
      description:
        'The suggestions object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner.',
    }),
  ),
  topicDetails: Schema.optionalKey(
    VideoTopicDetailsSchema.annotate({
      description:
        'The topicDetails object encapsulates information about Freebase topics associated with the video.',
    }),
  ),
}).annotate({ description: 'A *video* resource represents a YouTube video.' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const VideoAbuseReportSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional comments regarding the abuse report.' }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language that the content was viewed in.' }),
  ),
  reasonId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
    }),
  ),
  secondaryReasonId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the video.',
    }),
  ),
})

export type VideoAbuseReport = Schema.Schema.Type<typeof VideoAbuseReportSchema>

export const VideoAbuseReportSecondaryReasonSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of this abuse report secondary reason.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized label for this abuse report secondary reason.',
    }),
  ),
})

export type VideoAbuseReportSecondaryReason = Schema.Schema.Type<
  typeof VideoAbuseReportSecondaryReasonSchema
>

export const VideoAbuseReportReasonSnippetSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized label belonging to this abuse report reason.',
    }),
  ),
  secondaryReasons: Schema.optionalKey(
    Schema.Array(VideoAbuseReportSecondaryReasonSchema).annotate({
      description:
        'The secondary reasons associated with this reason, if any are available. (There might be 0 or more.)',
    }),
  ),
}).annotate({ description: 'Basic details about a video category, such as its localized title.' })

export type VideoAbuseReportReasonSnippet = Schema.Schema.Type<
  typeof VideoAbuseReportReasonSnippetSchema
>

export const VideoAbuseReportReasonSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of this abuse report reason.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#videoAbuseReportReason')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReason"`.',
  }),
  snippet: Schema.optionalKey(
    VideoAbuseReportReasonSnippetSchema.annotate({
      description: 'The `snippet` object contains basic details about the abuse report reason.',
    }),
  ),
}).annotate({
  description:
    'A `__videoAbuseReportReason__` resource identifies a reason that a video could be reported as abusive. Video abuse report reasons are used with `video.ReportAbuse`.',
})

export type VideoAbuseReportReason = Schema.Schema.Type<typeof VideoAbuseReportReasonSchema>

export const VideoAbuseReportReasonListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(VideoAbuseReportReasonSchema).annotate({
      description: 'A list of valid abuse reasons that are used with `video.ReportAbuse`.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#videoAbuseReportReasonListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReasonListResponse"`.',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `visitorId` identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type VideoAbuseReportReasonListResponse = Schema.Schema.Type<
  typeof VideoAbuseReportReasonListResponseSchema
>

export const VideoCategorySnippetSchema = Schema.Struct({
  assignable: Schema.optionalKey(Schema.Boolean),
  channelId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('UCBR8-60-B28hp2BmDPdntcQ')),
  ).annotate({ description: 'The YouTube channel that created the video category.' }),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The video category's title." })),
}).annotate({ description: 'Basic details about a video category, such as its localized title.' })

export type VideoCategorySnippet = Schema.Schema.Type<typeof VideoCategorySnippetSchema>

export const VideoCategorySchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the video category.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#videoCategory')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategory".',
  }),
  snippet: Schema.optionalKey(
    VideoCategorySnippetSchema.annotate({
      description:
        'The snippet object contains basic details about the video category, including its title.',
    }),
  ),
}).annotate({
  description:
    'A *videoCategory* resource identifies a category that has been or could be associated with uploaded videos.',
})

export type VideoCategory = Schema.Schema.Type<typeof VideoCategorySchema>

export const VideoCategoryListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(VideoCategorySchema).annotate({
      description:
        'A list of video categories that can be associated with YouTube videos. In this map, the video category ID is the map key, and its value is the corresponding videoCategory resource.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#videoCategoryListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategoryListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type VideoCategoryListResponse = Schema.Schema.Type<typeof VideoCategoryListResponseSchema>

export const VideoRatingSchema = Schema.Struct({
  rating: Schema.optionalKey(
    Schema.Literals(['none', 'like', 'dislike']).annotate({ description: 'Rating of a video.' }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID that YouTube uses to uniquely identify the video.',
    }),
  ),
}).annotate({ description: 'Basic details about rating of a video.' })

export type VideoRating = Schema.Schema.Type<typeof VideoRatingSchema>

export const VideoGetRatingResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(VideoRatingSchema).annotate({
      description: 'A list of ratings that match the request criteria.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#videoGetRatingResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#videoGetRatingResponse".',
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type VideoGetRatingResponse = Schema.Schema.Type<typeof VideoGetRatingResponseSchema>

export const VideoListResponseSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of this resource.' })),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serialized EventId of the request which produced this response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  items: Schema.optionalKey(Schema.Array(VideoSchema)),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('youtube#videoListResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "youtube#videoListResponse".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The visitorId identifies the visitor.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type VideoListResponse = Schema.Schema.Type<typeof VideoListResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AbuseReportSchema),
  response: Schema.toStandardSchemaV1(AbuseReportSchema),
})

export const getYoutubeV3ActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      channelId: Schema.optionalKey(Schema.String),
      home: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      mine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      publishedAfter: Schema.optionalKey(Schema.String),
      publishedBefore: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivityListResponseSchema),
})

export const getYoutubeV3CaptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      videoId: Schema.String,
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      onBehalfOf: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CaptionListResponseSchema),
})

export const putYoutubeV3CaptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOf: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      sync: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CaptionSchema),
})

export const postYoutubeV3CaptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOf: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      sync: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CaptionSchema),
})

export const deleteYoutubeV3CaptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      onBehalfOf: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getYoutubeV3CaptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOf: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      tfmt: Schema.optionalKey(Schema.String),
      tlang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postYoutubeV3ChannelBannersInsertHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      channelId: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelBannerResourceSchema),
})

export const getYoutubeV3ChannelSectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      channelId: Schema.optionalKey(Schema.String),
      hl: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      mine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelSectionListResponseSchema),
})

export const putYoutubeV3ChannelSectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSectionSchema),
  response: Schema.toStandardSchemaV1(ChannelSectionSchema),
})

export const postYoutubeV3ChannelSectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSectionSchema),
  response: Schema.toStandardSchemaV1(ChannelSectionSchema),
})

export const deleteYoutubeV3ChannelSectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getYoutubeV3ChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      categoryId: Schema.optionalKey(Schema.String),
      forHandle: Schema.optionalKey(Schema.String),
      forUsername: Schema.optionalKey(Schema.String),
      hl: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      managedByMe: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      mine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      mySubscribers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelListResponseSchema),
})

export const putYoutubeV3ChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getYoutubeV3CommentThreadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      allThreadsRelatedToChannelId: Schema.optionalKey(Schema.String),
      channelId: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      moderationStatus: Schema.optionalKey(
        Schema.Literals(['published', 'heldForReview', 'likelySpam', 'rejected']),
      ),
      order: Schema.optionalKey(Schema.Literals(['orderUnspecified', 'time', 'relevance'])),
      pageToken: Schema.optionalKey(Schema.String),
      searchTerms: Schema.optionalKey(Schema.String),
      textFormat: Schema.optionalKey(
        Schema.Literals(['textFormatUnspecified', 'html', 'plainText']),
      ),
      videoId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentThreadListResponseSchema),
})

export const putYoutubeV3CommentThreadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentThreadSchema),
  response: Schema.toStandardSchemaV1(CommentThreadSchema),
})

export const postYoutubeV3CommentThreadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentThreadSchema),
  response: Schema.toStandardSchemaV1(CommentThreadSchema),
})

export const getYoutubeV3CommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      parentId: Schema.optionalKey(Schema.String),
      textFormat: Schema.optionalKey(
        Schema.Literals(['textFormatUnspecified', 'html', 'plainText']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentListResponseSchema),
})

export const putYoutubeV3CommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const postYoutubeV3CommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const deleteYoutubeV3CommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
})

export const postYoutubeV3CommentsMarkAsSpamHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
})

export const postYoutubeV3CommentsSetModerationStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      moderationStatus: Schema.Literals(['published', 'heldForReview', 'likelySpam', 'rejected']),
      banAuthor: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getYoutubeV3I18nLanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      hl: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(I18nLanguageListResponseSchema),
})

export const getYoutubeV3I18nRegionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      hl: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(I18nRegionListResponseSchema),
})

export const getYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      broadcastStatus: Schema.optionalKey(
        Schema.Literals([
          'broadcastStatusFilterUnspecified',
          'all',
          'active',
          'upcoming',
          'completed',
        ]),
      ),
      broadcastType: Schema.optionalKey(
        Schema.Literals(['broadcastTypeFilterUnspecified', 'all', 'event', 'persistent']),
      ),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      mine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveBroadcastListResponseSchema),
})

export const putYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveBroadcastSchema),
  response: Schema.toStandardSchemaV1(LiveBroadcastSchema),
})

export const postYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveBroadcastSchema),
  response: Schema.toStandardSchemaV1(LiveBroadcastSchema),
})

export const deleteYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postYoutubeV3LiveBroadcastsBindHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      streamId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveBroadcastSchema),
})

export const postYoutubeV3LiveBroadcastsCuepointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      part: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CuepointSchema),
  response: Schema.toStandardSchemaV1(CuepointSchema),
})

export const postYoutubeV3LiveBroadcastsTransitionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      broadcastStatus: Schema.Literals(['statusUnspecified', 'testing', 'live', 'complete']),
      id: Schema.String,
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveBroadcastSchema),
})

export const postYoutubeV3LiveChatBansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveChatBanSchema),
  response: Schema.toStandardSchemaV1(LiveChatBanSchema),
})

export const deleteYoutubeV3LiveChatBansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
})

export const getYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      liveChatId: Schema.String,
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      hl: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(200),
            Schema.isLessThanOrEqualTo(2000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      profileImageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(16),
            Schema.isLessThanOrEqualTo(720),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveChatMessageListResponseSchema),
})

export const postYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveChatMessageSchema),
  response: Schema.toStandardSchemaV1(LiveChatMessageSchema),
})

export const deleteYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
})

export const getYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      liveChatId: Schema.String,
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveChatModeratorListResponseSchema),
})

export const postYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveChatModeratorSchema),
  response: Schema.toStandardSchemaV1(LiveChatModeratorSchema),
})

export const deleteYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
})

export const getYoutubeV3LiveStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      mine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveStreamListResponseSchema),
})

export const putYoutubeV3LiveStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveStreamSchema),
  response: Schema.toStandardSchemaV1(LiveStreamSchema),
})

export const postYoutubeV3LiveStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiveStreamSchema),
  response: Schema.toStandardSchemaV1(LiveStreamSchema),
})

export const deleteYoutubeV3LiveStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getYoutubeV3MembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      filterByMemberChannelId: Schema.optionalKey(Schema.String),
      hasAccessToLevel: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      mode: Schema.optionalKey(
        Schema.Literals(['listMembersModeUnknown', 'updates', 'all_current']),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberListResponseSchema),
})

export const getYoutubeV3MembershipsLevelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipsLevelListResponseSchema),
})

export const getYoutubeV3PlaylistImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
      part: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaylistImageListResponseSchema),
})

export const putYoutubeV3PlaylistImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      part: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlaylistImageSchema),
  response: Schema.toStandardSchemaV1(PlaylistImageSchema),
})

export const postYoutubeV3PlaylistImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      part: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaylistImageSchema),
})

export const deleteYoutubeV3PlaylistImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getYoutubeV3PlaylistItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      playlistId: Schema.optionalKey(Schema.String),
      videoId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaylistItemListResponseSchema),
})

export const putYoutubeV3PlaylistItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlaylistItemSchema),
  response: Schema.toStandardSchemaV1(PlaylistItemSchema),
})

export const postYoutubeV3PlaylistItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlaylistItemSchema),
  response: Schema.toStandardSchemaV1(PlaylistItemSchema),
})

export const deleteYoutubeV3PlaylistItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getYoutubeV3PlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      channelId: Schema.optionalKey(Schema.String),
      hl: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      mine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaylistListResponseSchema),
})

export const putYoutubeV3PlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlaylistSchema),
  response: Schema.toStandardSchemaV1(PlaylistSchema),
})

export const postYoutubeV3PlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlaylistSchema),
  response: Schema.toStandardSchemaV1(PlaylistSchema),
})

export const deleteYoutubeV3PlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getYoutubeV3SearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      channelId: Schema.optionalKey(Schema.String),
      channelType: Schema.optionalKey(Schema.Literals(['channelTypeUnspecified', 'any', 'show'])),
      eventType: Schema.optionalKey(Schema.Literals(['none', 'upcoming', 'live', 'completed'])),
      forContentOwner: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      forDeveloper: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      forMine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      location: Schema.optionalKey(Schema.String),
      locationRadius: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(
        Schema.Literals([
          'searchSortUnspecified',
          'date',
          'rating',
          'viewCount',
          'relevance',
          'title',
          'videoCount',
        ]),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      publishedAfter: Schema.optionalKey(Schema.String),
      publishedBefore: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
      relevanceLanguage: Schema.optionalKey(Schema.String),
      safeSearch: Schema.optionalKey(
        Schema.Literals(['safeSearchSettingUnspecified', 'none', 'moderate', 'strict']),
      ),
      topicId: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      videoCaption: Schema.optionalKey(
        Schema.Literals(['videoCaptionUnspecified', 'any', 'closedCaption', 'none']),
      ),
      videoCategoryId: Schema.optionalKey(Schema.String),
      videoDefinition: Schema.optionalKey(Schema.Literals(['any', 'standard', 'high'])),
      videoDimension: Schema.optionalKey(Schema.Literals(['any', '2d', '3d'])),
      videoDuration: Schema.optionalKey(
        Schema.Literals(['videoDurationUnspecified', 'any', 'short', 'medium', 'long']),
      ),
      videoEmbeddable: Schema.optionalKey(
        Schema.Literals(['videoEmbeddableUnspecified', 'any', 'true']),
      ),
      videoLicense: Schema.optionalKey(Schema.Literals(['any', 'youtube', 'creativeCommon'])),
      videoPaidProductPlacement: Schema.optionalKey(
        Schema.Literals(['videoPaidProductPlacementUnspecified', 'any', 'true']),
      ),
      videoSyndicated: Schema.optionalKey(
        Schema.Literals(['videoSyndicatedUnspecified', 'any', 'true']),
      ),
      videoType: Schema.optionalKey(
        Schema.Literals(['videoTypeUnspecified', 'any', 'movie', 'episode']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchListResponseSchema),
})

export const getYoutubeV3SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      channelId: Schema.optionalKey(Schema.String),
      forChannelId: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50)),
      ),
      mine: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      myRecentSubscribers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      mySubscribers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(
        Schema.Literals(['subscriptionOrderUnspecified', 'relevance', 'unread', 'alphabetical']),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionListResponseSchema),
})

export const postYoutubeV3SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const deleteYoutubeV3SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
    }),
  ),
})

export const getYoutubeV3SuperChatEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      hl: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SuperChatEventListResponseSchema),
})

export const postYoutubeV3TestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      externalChannelId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestItemSchema),
  response: Schema.toStandardSchemaV1(TestItemSchema),
})

export const getYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      externalChannelId: Schema.optionalKey(Schema.String),
      linkingToken: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['linkUnspecified', 'channelToStoreLink'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThirdPartyLinkListResponseSchema),
})

export const putYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      externalChannelId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ThirdPartyLinkSchema),
  response: Schema.toStandardSchemaV1(ThirdPartyLinkSchema),
})

export const postYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      externalChannelId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ThirdPartyLinkSchema),
  response: Schema.toStandardSchemaV1(ThirdPartyLinkSchema),
})

export const deleteYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      linkingToken: Schema.String,
      type: Schema.Literals(['linkUnspecified', 'channelToStoreLink']),
      externalChannelId: Schema.optionalKey(Schema.String),
      part: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const postYoutubeV3ThumbnailsSetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      videoId: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThumbnailSetResponseSchema),
})

export const getYoutubeV3VideoAbuseReportReasonsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      hl: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoAbuseReportReasonListResponseSchema),
})

export const getYoutubeV3VideoCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      hl: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      regionCode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoCategoryListResponseSchema),
})

export const getYoutubeV3VideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      chart: Schema.optionalKey(Schema.Literals(['chartUnspecified', 'mostPopular'])),
      hl: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      locale: Schema.optionalKey(Schema.String),
      maxHeight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(72),
            Schema.isLessThanOrEqualTo(8192),
          ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
      maxWidth: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(72),
            Schema.isLessThanOrEqualTo(8192),
          ),
      ),
      myRating: Schema.optionalKey(Schema.Literals(['none', 'like', 'dislike'])),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
      videoCategoryId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoListResponseSchema),
})

export const putYoutubeV3VideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoSchema),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const postYoutubeV3VideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      part: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      autoLevels: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      notifySubscribers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
      stabilize: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const deleteYoutubeV3VideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getYoutubeV3VideosGetRatingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoGetRatingResponseSchema),
})

export const postYoutubeV3VideosRateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      id: Schema.String,
      rating: Schema.Literals(['none', 'like', 'dislike']),
    }),
  ),
})

export const postYoutubeV3VideosReportAbuseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VideoAbuseReportSchema),
})

export const postYoutubeV3WatermarksSetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      channelId: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postYoutubeV3WatermarksUnsetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      channelId: Schema.String,
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
})
