import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbuseTypeSchema = z.object({ id: z.string().exactOptional() })

export type AbuseType = z.infer<typeof AbuseTypeSchema>

export const EntitySchema = z.object({
  id: z.string().exactOptional(),
  typeId: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type Entity = z.infer<typeof EntitySchema>

export const RelatedEntitySchema = z.object({ entity: EntitySchema.exactOptional() })

export type RelatedEntity = z.infer<typeof RelatedEntitySchema>

export const AbuseReportSchema = z.object({
  abuseTypes: z.array(AbuseTypeSchema).exactOptional(),
  description: z.string().exactOptional(),
  relatedEntities: z.array(RelatedEntitySchema).exactOptional(),
  subject: EntitySchema.exactOptional(),
})

export type AbuseReport = z.infer<typeof AbuseReportSchema>

export const AccessPolicySchema = z
  .object({
    allowed: z
      .boolean()
      .meta({
        description:
          'The value of allowed indicates whether the access to the policy is allowed or denied by default.',
      })
      .exactOptional(),
    exception: z
      .array(z.string())
      .meta({
        description:
          'A list of region codes that identify countries where the default policy do not apply.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Rights management policy for YouTube resources.' })

export type AccessPolicy = z.infer<typeof AccessPolicySchema>

export const ResourceIdSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'The type of the API resource.' }).exactOptional(),
    playlistId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.',
      })
      .exactOptional(),
    videoId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A resource id is a generic reference that points to another YouTube resource.',
  })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ActivityContentDetailsBulletinSchema = z
  .object({
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object contains information that identifies the resource associated with a bulletin post. @mutable youtube.activities.insert',
    }).exactOptional(),
  })
  .meta({ description: 'Details about a channel bulletin post.' })

export type ActivityContentDetailsBulletin = z.infer<typeof ActivityContentDetailsBulletinSchema>

export const ActivityContentDetailsChannelItemSchema = z
  .object({
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object contains information that identifies the resource that was added to the channel.',
    }).exactOptional(),
  })
  .meta({ description: 'Details about a resource which was added to a channel.' })

export type ActivityContentDetailsChannelItem = z.infer<
  typeof ActivityContentDetailsChannelItemSchema
>

export const ActivityContentDetailsCommentSchema = z
  .object({
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object contains information that identifies the resource associated with the comment.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a resource that received a comment.' })

export type ActivityContentDetailsComment = z.infer<typeof ActivityContentDetailsCommentSchema>

export const ActivityContentDetailsFavoriteSchema = z
  .object({
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object contains information that identifies the resource that was marked as a favorite.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a video that was marked as a favorite video.' })

export type ActivityContentDetailsFavorite = z.infer<typeof ActivityContentDetailsFavoriteSchema>

export const ActivityContentDetailsLikeSchema = z
  .object({
    resourceId: ResourceIdSchema.meta({
      description: 'The resourceId object contains information that identifies the rated resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a resource that received a positive (like) rating.' })

export type ActivityContentDetailsLike = z.infer<typeof ActivityContentDetailsLikeSchema>

export const ActivityContentDetailsPlaylistItemSchema = z
  .object({
    playlistId: z
      .string()
      .meta({ description: 'The value that YouTube uses to uniquely identify the playlist.' })
      .exactOptional(),
    playlistItemId: z
      .string()
      .meta({ description: 'ID of the item within the playlist.' })
      .exactOptional(),
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object contains information about the resource that was added to the playlist.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a new playlist item.' })

export type ActivityContentDetailsPlaylistItem = z.infer<
  typeof ActivityContentDetailsPlaylistItemSchema
>

export const ActivityContentDetailsPromotedItemSchema = z
  .object({
    adTag: z
      .string()
      .meta({ description: 'The URL the client should fetch to request a promoted item.' })
      .exactOptional(),
    clickTrackingUrl: z
      .string()
      .meta({
        description:
          'The URL the client should ping to indicate that the user clicked through on this promoted item.',
      })
      .exactOptional(),
    creativeViewUrl: z
      .string()
      .meta({
        description:
          'The URL the client should ping to indicate that the user was shown this promoted item.',
      })
      .exactOptional(),
    ctaType: z
      .enum(['ctaTypeUnspecified', 'visitAdvertiserSite'])
      .meta({
        description:
          'The type of call-to-action, a message to the user indicating action that can be taken.',
      })
      .exactOptional(),
    customCtaButtonText: z
      .string()
      .meta({
        description:
          'The custom call-to-action button text. If specified, it will override the default button text for the cta_type.',
      })
      .exactOptional(),
    descriptionText: z
      .string()
      .meta({ description: 'The text description to accompany the promoted item.' })
      .exactOptional(),
    destinationUrl: z
      .string()
      .meta({
        description:
          "The URL the client should direct the user to, if the user chooses to visit the advertiser's website.",
      })
      .exactOptional(),
    forecastingUrl: z
      .array(z.string())
      .meta({
        description:
          'The list of forecasting URLs. The client should ping all of these URLs when a promoted item is not available, to indicate that a promoted item could have been shown.',
      })
      .exactOptional(),
    impressionUrl: z
      .array(z.string())
      .meta({
        description:
          'The list of impression URLs. The client should ping all of these URLs to indicate that the user was shown this promoted item.',
      })
      .exactOptional(),
    videoId: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the promoted video.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a resource which is being promoted.' })

export type ActivityContentDetailsPromotedItem = z.infer<
  typeof ActivityContentDetailsPromotedItemSchema
>

export const ActivityContentDetailsRecommendationSchema = z
  .object({
    reason: z
      .enum(['reasonUnspecified', 'videoFavorited', 'videoLiked', 'videoWatched'])
      .meta({ description: 'The reason that the resource is recommended to the user.' })
      .exactOptional(),
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object contains information that identifies the recommended resource.',
    }).exactOptional(),
    seedResourceId: ResourceIdSchema.meta({
      description:
        'The seedResourceId object contains information about the resource that caused the recommendation.',
    }).exactOptional(),
  })
  .meta({ description: 'Information that identifies the recommended resource.' })

export type ActivityContentDetailsRecommendation = z.infer<
  typeof ActivityContentDetailsRecommendationSchema
>

export const ActivityContentDetailsSocialSchema = z
  .object({
    author: z
      .string()
      .meta({ description: 'The author of the social network post.' })
      .exactOptional(),
    imageUrl: z.string().meta({ description: "An image of the post's author." }).exactOptional(),
    referenceUrl: z
      .string()
      .meta({ description: 'The URL of the social network post.' })
      .exactOptional(),
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object encapsulates information that identifies the resource associated with a social network post.',
    }).exactOptional(),
    type: z
      .enum(['unspecified', 'googlePlus', 'facebook', 'twitter'])
      .meta({ description: 'The name of the social network.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a social network post.' })

export type ActivityContentDetailsSocial = z.infer<typeof ActivityContentDetailsSocialSchema>

export const ActivityContentDetailsSubscriptionSchema = z
  .object({
    resourceId: ResourceIdSchema.meta({
      description:
        'The resourceId object contains information that identifies the resource that the user subscribed to.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a channel that a user subscribed to.' })

export type ActivityContentDetailsSubscription = z.infer<
  typeof ActivityContentDetailsSubscriptionSchema
>

export const ActivityContentDetailsUploadSchema = z
  .object({
    videoId: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the uploaded video.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the uploaded video.' })

export type ActivityContentDetailsUpload = z.infer<typeof ActivityContentDetailsUploadSchema>

export const ActivityContentDetailsSchema = z
  .object({
    bulletin: ActivityContentDetailsBulletinSchema.meta({
      description:
        'The bulletin object contains details about a channel bulletin post. This object is only present if the snippet.type is bulletin.',
    }).exactOptional(),
    channelItem: ActivityContentDetailsChannelItemSchema.meta({
      description:
        'The channelItem object contains details about a resource which was added to a channel. This property is only present if the snippet.type is channelItem.',
    }).exactOptional(),
    comment: ActivityContentDetailsCommentSchema.meta({
      description:
        'The comment object contains information about a resource that received a comment. This property is only present if the snippet.type is comment.',
    }).exactOptional(),
    favorite: ActivityContentDetailsFavoriteSchema.meta({
      description:
        'The favorite object contains information about a video that was marked as a favorite video. This property is only present if the snippet.type is favorite.',
    }).exactOptional(),
    like: ActivityContentDetailsLikeSchema.meta({
      description:
        'The like object contains information about a resource that received a positive (like) rating. This property is only present if the snippet.type is like.',
    }).exactOptional(),
    playlistItem: ActivityContentDetailsPlaylistItemSchema.meta({
      description:
        'The playlistItem object contains information about a new playlist item. This property is only present if the snippet.type is playlistItem.',
    }).exactOptional(),
    promotedItem: ActivityContentDetailsPromotedItemSchema.meta({
      description:
        'The promotedItem object contains details about a resource which is being promoted. This property is only present if the snippet.type is promotedItem.',
    }).exactOptional(),
    recommendation: ActivityContentDetailsRecommendationSchema.meta({
      description:
        'The recommendation object contains information about a recommended resource. This property is only present if the snippet.type is recommendation.',
    }).exactOptional(),
    social: ActivityContentDetailsSocialSchema.meta({
      description:
        'The social object contains details about a social network post. This property is only present if the snippet.type is social.',
    }).exactOptional(),
    subscription: ActivityContentDetailsSubscriptionSchema.meta({
      description:
        'The subscription object contains information about a channel that a user subscribed to. This property is only present if the snippet.type is subscription.',
    }).exactOptional(),
    upload: ActivityContentDetailsUploadSchema.meta({
      description:
        'The upload object contains information about the uploaded video. This property is only present if the snippet.type is upload.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Details about the content of an activity: the video that was shared, the channel that was subscribed to, etc.',
  })

export type ActivityContentDetails = z.infer<typeof ActivityContentDetailsSchema>

export const ThumbnailSchema = z
  .object({
    height: z
      .uint32()
      .meta({ description: '(Optional) Height of the thumbnail image.' })
      .exactOptional(),
    url: z.string().meta({ description: "The thumbnail image's URL." }).exactOptional(),
    width: z
      .uint32()
      .meta({ description: '(Optional) Width of the thumbnail image.' })
      .exactOptional(),
  })
  .meta({ description: 'A thumbnail is an image representing a YouTube resource.' })

export type Thumbnail = z.infer<typeof ThumbnailSchema>

export const ThumbnailDetailsSchema = z
  .object({
    high: ThumbnailSchema.meta({
      description: 'The high quality image for this resource.',
    }).exactOptional(),
    maxres: ThumbnailSchema.meta({
      description: 'The maximum resolution quality image for this resource.',
    }).exactOptional(),
    medium: ThumbnailSchema.meta({
      description: 'The medium quality image for this resource.',
    }).exactOptional(),
    standard: ThumbnailSchema.meta({
      description: 'The standard quality image for this resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Internal representation of thumbnails for a YouTube resource.' })

export type ThumbnailDetails = z.infer<typeof ThumbnailDetailsSchema>

export const ActivitySnippetSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the channel associated with the activity.',
      })
      .exactOptional(),
    channelTitle: z
      .string()
      .meta({ description: 'Channel title for the channel responsible for this activity' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the resource primarily associated with the activity. @mutable youtube.activities.insert',
      })
      .exactOptional(),
    groupId: z
      .string()
      .meta({
        description:
          "The group ID associated with the activity. A group ID identifies user events that are associated with the same user and resource. For example, if a user rates a video and marks the same video as a favorite, the entries for those events would have the same group ID in the user's activity feed. In your user interface, you can avoid repetition by grouping events with the same groupId value.",
      })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the video was uploaded.' })
      .exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the resource that is primarily associated with the activity. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the resource primarily associated with the activity.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of activity that the resource describes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Basic details about an activity, including title, description, thumbnails, activity type and group. Next ID: 12',
  })

export type ActivitySnippet = z.infer<typeof ActivitySnippetSchema>

export const ActivitySchema = z
  .object({
    contentDetails: ActivityContentDetailsSchema.meta({
      description:
        "The contentDetails object contains information about the content associated with the activity. For example, if the snippet.type value is videoRated, then the contentDetails object's content identifies the rated video.",
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the activity.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#activity')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#activity".',
      })
      .exactOptional(),
    snippet: ActivitySnippetSchema.meta({
      description:
        "The snippet object contains basic details about the activity, including the activity's type and group ID.",
    }).exactOptional(),
  })
  .meta({
    description:
      'An *activity* resource contains information about an action that a particular channel, or user, has taken on YouTube.The actions reported in activity feeds include rating a video, sharing a video, marking a video as a favorite, commenting on a video, uploading a video, and so forth. Each activity resource identifies the type of action, the channel associated with the action, and the resource(s) associated with the action, such as the video that was rated or uploaded.',
  })

export type Activity = z.infer<typeof ActivitySchema>

export const PageInfoSchema = z
  .object({
    resultsPerPage: z
      .int32()
      .meta({ description: 'The number of results included in the API response.' })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({ description: 'The total number of results in the result set.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Paging details for lists of resources, including total number of items available and number of resources returned in a single page.',
  })

export type PageInfo = z.infer<typeof PageInfoSchema>

export const TokenPaginationSchema = z
  .object({})
  .meta({ description: 'Stub token pagination template to suppress results.' })

export type TokenPagination = z.infer<typeof TokenPaginationSchema>

export const ActivityListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z.array(ActivitySchema).exactOptional(),
  kind: z
    .string()
    .default('youtube#activityListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#activityListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type ActivityListResponse = z.infer<typeof ActivityListResponseSchema>

export const CaptionSnippetSchema = z
  .object({
    audioTrackType: z
      .enum(['unknown', 'primary', 'commentary', 'descriptive'])
      .meta({ description: 'The type of audio track associated with the caption track.' })
      .exactOptional(),
    failureReason: z
      .enum(['unknownFormat', 'unsupportedFormat', 'processingFailed'])
      .meta({
        description:
          "The reason that YouTube failed to process the caption track. This property is only present if the state property's value is failed.",
      })
      .exactOptional(),
    isAutoSynced: z
      .boolean()
      .meta({
        description:
          'Indicates whether YouTube synchronized the caption track to the audio track in the video. The value will be true if a sync was explicitly requested when the caption track was uploaded. For example, when calling the captions.insert or captions.update methods, you can set the sync parameter to true to instruct YouTube to sync the uploaded track to the video. If the value is false, YouTube uses the time codes in the uploaded caption track to determine when to display captions.',
      })
      .exactOptional(),
    isCC: z
      .boolean()
      .meta({
        description:
          'Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is false.',
      })
      .exactOptional(),
    isDraft: z
      .boolean()
      .meta({
        description:
          'Indicates whether the caption track is a draft. If the value is true, then the track is not publicly visible. The default value is false. @mutable youtube.captions.insert youtube.captions.update',
      })
      .exactOptional(),
    isEasyReader: z
      .boolean()
      .meta({
        description:
          'Indicates whether caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is false.',
      })
      .exactOptional(),
    isLarge: z
      .boolean()
      .meta({
        description:
          'Indicates whether the caption track uses large text for the vision-impaired. The default value is false.',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of the caption track. The property value is a BCP-47 language tag.',
      })
      .exactOptional(),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the caption track was last updated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the caption track. The name is intended to be visible to the user as an option during playback.',
      })
      .exactOptional(),
    status: z
      .enum(['serving', 'syncing', 'failed'])
      .meta({ description: "The caption track's status." })
      .exactOptional(),
    trackKind: z
      .enum(['standard', 'ASR', 'forced'])
      .meta({ description: "The caption track's type." })
      .exactOptional(),
    videoId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the video associated with the caption track. @mutable youtube.captions.insert',
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic details about a caption track, such as its language and name.' })

export type CaptionSnippet = z.infer<typeof CaptionSnippetSchema>

export const CaptionSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the caption track.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#caption')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#caption".',
      })
      .exactOptional(),
    snippet: CaptionSnippetSchema.meta({
      description: 'The snippet object contains basic details about the caption.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *caption* resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.',
  })

export type Caption = z.infer<typeof CaptionSchema>

export const CaptionListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(CaptionSchema)
    .meta({ description: 'A list of captions that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#captionListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#captionListResponse".',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type CaptionListResponse = z.infer<typeof CaptionListResponseSchema>

export const IngestionInfoSchema = z
  .object({
    backupIngestionAddress: z
      .string()
      .meta({
        description:
          'The backup ingestion URL that you should use to stream video to YouTube. You have the option of simultaneously streaming the content that you are sending to the ingestionAddress to this URL.',
      })
      .exactOptional(),
    ingestionAddress: z
      .string()
      .meta({
        description:
          'The primary ingestion URL that you should use to stream video to YouTube. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or you may need to concatenate them in the following format: *STREAM_URL/STREAM_NAME* ',
      })
      .exactOptional(),
    rtmpsBackupIngestionAddress: z
      .string()
      .meta({
        description:
          'This ingestion url may be used instead of backupIngestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
      })
      .exactOptional(),
    rtmpsIngestionAddress: z
      .string()
      .meta({
        description:
          'This ingestion url may be used instead of ingestionAddress in order to stream via RTMPS. Not applicable to non-RTMP streams.',
      })
      .exactOptional(),
    streamName: z
      .string()
      .meta({ description: 'The stream name that YouTube assigns to the video stream.' })
      .exactOptional(),
  })
  .meta({
    description: 'Describes information necessary for ingesting an RTMP, HTTP, or SRT stream.',
  })

export type IngestionInfo = z.infer<typeof IngestionInfoSchema>

export const CdnSettingsSchema = z
  .object({
    format: z
      .string()
      .meta({
        description: 'The format of the video stream that you are sending to Youtube. ',
        deprecated: true,
      })
      .exactOptional(),
    frameRate: z
      .enum(['30fps', '60fps', 'variable'])
      .meta({ description: 'The frame rate of the inbound video data.' })
      .exactOptional(),
    ingestionInfo: IngestionInfoSchema.meta({
      description:
        'The ingestionInfo object contains information that YouTube provides that you need to transmit your RTMP or HTTP stream to YouTube.',
    }).exactOptional(),
    ingestionType: z
      .enum(['rtmp', 'dash', 'webrtc', 'hls'])
      .meta({ description: ' The method or protocol used to transmit the video stream.' })
      .exactOptional(),
    resolution: z
      .enum(['240p', '360p', '480p', '720p', '1080p', '1440p', '2160p', 'variable'])
      .meta({ description: 'The resolution of the inbound video data.' })
      .exactOptional(),
  })
  .meta({ description: 'Brief description of the live stream cdn settings.' })

export type CdnSettings = z.infer<typeof CdnSettingsSchema>

export const ChannelAuditDetailsSchema = z
  .object({
    communityGuidelinesGoodStanding: z
      .boolean()
      .meta({ description: 'Whether or not the channel respects the community guidelines.' })
      .exactOptional(),
    contentIdClaimsGoodStanding: z
      .boolean()
      .meta({ description: 'Whether or not the channel has any unresolved claims.' })
      .exactOptional(),
    copyrightStrikesGoodStanding: z
      .boolean()
      .meta({ description: 'Whether or not the channel has any copyright strikes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The auditDetails object encapsulates channel data that is relevant for YouTube Partners during the audit process.',
  })

export type ChannelAuditDetails = z.infer<typeof ChannelAuditDetailsSchema>

export const ChannelSettingsSchema = z
  .object({
    country: z.string().meta({ description: 'The country of the channel.' }).exactOptional(),
    defaultLanguage: z.string().exactOptional(),
    defaultTab: z
      .string()
      .meta({
        description: 'Which content tab users should see when viewing the channel.',
        deprecated: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Specifies the channel description.' })
      .exactOptional(),
    featuredChannelsTitle: z
      .string()
      .meta({ description: 'Title for the featured channels tab.', deprecated: true })
      .exactOptional(),
    featuredChannelsUrls: z
      .array(z.string())
      .meta({ description: 'The list of featured channels.', deprecated: true })
      .exactOptional(),
    keywords: z
      .string()
      .meta({ description: 'Lists keywords associated with the channel, comma-separated.' })
      .exactOptional(),
    moderateComments: z
      .boolean()
      .meta({
        description:
          'Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.',
      })
      .exactOptional(),
    profileColor: z
      .string()
      .meta({
        description: 'A prominent color that can be rendered on this channel page.',
        deprecated: true,
      })
      .exactOptional(),
    showBrowseView: z
      .boolean()
      .meta({
        description: 'Whether the tab to browse the videos should be displayed.',
        deprecated: true,
      })
      .exactOptional(),
    showRelatedChannels: z
      .boolean()
      .meta({ description: 'Whether related channels should be proposed.', deprecated: true })
      .exactOptional(),
    title: z.string().meta({ description: 'Specifies the channel title.' }).exactOptional(),
    trackingAnalyticsAccountId: z
      .string()
      .meta({
        description:
          'The ID for a Google Analytics account to track and measure traffic to the channels.',
      })
      .exactOptional(),
    unsubscribedTrailer: z
      .string()
      .meta({ description: 'The trailer of the channel, for users that are not subscribers.' })
      .exactOptional(),
  })
  .meta({ description: 'Branding properties for the channel view.' })

export type ChannelSettings = z.infer<typeof ChannelSettingsSchema>

export const PropertyValueSchema = z
  .object({
    property: z.string().meta({ description: 'A property.' }).exactOptional(),
    value: z.string().meta({ description: "The property's value." }).exactOptional(),
  })
  .meta({ description: 'A pair Property / Value.' })

export type PropertyValue = z.infer<typeof PropertyValueSchema>

export const LanguageTagSchema = z.object({ value: z.string().exactOptional() })

export type LanguageTag = z.infer<typeof LanguageTagSchema>

export const LocalizedStringSchema = z.object({
  language: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type LocalizedString = z.infer<typeof LocalizedStringSchema>

export const LocalizedPropertySchema = z.object({
  defaultLanguage: LanguageTagSchema.meta({
    description: 'The language of the default property.',
  }).exactOptional(),
  localized: z.array(LocalizedStringSchema).exactOptional(),
})

export type LocalizedProperty = z.infer<typeof LocalizedPropertySchema>

export const ImageSettingsSchema = z
  .object({
    backgroundImageUrl: LocalizedPropertySchema.meta({
      description:
        'The URL for the background image shown on the video watch page. The image should be 1200px by 615px, with a maximum file size of 128k.',
      deprecated: true,
    }).exactOptional(),
    bannerExternalUrl: z
      .string()
      .meta({
        description:
          'This is generated when a ChannelBanner.Insert request has succeeded for the given channel.',
      })
      .exactOptional(),
    bannerImageUrl: z
      .string()
      .meta({ description: 'Banner image. Desktop size (1060x175).', deprecated: true })
      .exactOptional(),
    bannerMobileExtraHdImageUrl: z
      .string()
      .meta({
        description: 'Banner image. Mobile size high resolution (1440x395).',
        deprecated: true,
      })
      .exactOptional(),
    bannerMobileHdImageUrl: z
      .string()
      .meta({
        description: 'Banner image. Mobile size high resolution (1280x360).',
        deprecated: true,
      })
      .exactOptional(),
    bannerMobileImageUrl: z
      .string()
      .meta({ description: 'Banner image. Mobile size (640x175).', deprecated: true })
      .exactOptional(),
    bannerMobileLowImageUrl: z
      .string()
      .meta({ description: 'Banner image. Mobile size low resolution (320x88).', deprecated: true })
      .exactOptional(),
    bannerMobileMediumHdImageUrl: z
      .string()
      .meta({
        description: 'Banner image. Mobile size medium/high resolution (960x263).',
        deprecated: true,
      })
      .exactOptional(),
    bannerTabletExtraHdImageUrl: z
      .string()
      .meta({
        description: 'Banner image. Tablet size extra high resolution (2560x424).',
        deprecated: true,
      })
      .exactOptional(),
    bannerTabletHdImageUrl: z
      .string()
      .meta({
        description: 'Banner image. Tablet size high resolution (2276x377).',
        deprecated: true,
      })
      .exactOptional(),
    bannerTabletImageUrl: z
      .string()
      .meta({ description: 'Banner image. Tablet size (1707x283).', deprecated: true })
      .exactOptional(),
    bannerTabletLowImageUrl: z
      .string()
      .meta({
        description: 'Banner image. Tablet size low resolution (1138x188).',
        deprecated: true,
      })
      .exactOptional(),
    bannerTvHighImageUrl: z
      .string()
      .meta({ description: 'Banner image. TV size high resolution (1920x1080).', deprecated: true })
      .exactOptional(),
    bannerTvImageUrl: z
      .string()
      .meta({
        description: 'Banner image. TV size extra high resolution (2120x1192).',
        deprecated: true,
      })
      .exactOptional(),
    bannerTvLowImageUrl: z
      .string()
      .meta({ description: 'Banner image. TV size low resolution (854x480).', deprecated: true })
      .exactOptional(),
    bannerTvMediumImageUrl: z
      .string()
      .meta({
        description: 'Banner image. TV size medium resolution (1280x720).',
        deprecated: true,
      })
      .exactOptional(),
    largeBrandedBannerImageImapScript: LocalizedPropertySchema.meta({
      description: 'The image map script for the large banner image.',
      deprecated: true,
    }).exactOptional(),
    largeBrandedBannerImageUrl: LocalizedPropertySchema.meta({
      description:
        'The URL for the 854px by 70px image that appears below the video player in the expanded video view of the video watch page.',
      deprecated: true,
    }).exactOptional(),
    smallBrandedBannerImageImapScript: LocalizedPropertySchema.meta({
      description: 'The image map script for the small banner image.',
      deprecated: true,
    }).exactOptional(),
    smallBrandedBannerImageUrl: LocalizedPropertySchema.meta({
      description:
        'The URL for the 640px by 70px banner image that appears below the video player in the default view of the video watch page. The URL for the image that appears above the top-left corner of the video player. This is a 25-pixel-high image with a flexible width that cannot exceed 170 pixels.',
      deprecated: true,
    }).exactOptional(),
    trackingImageUrl: z
      .string()
      .meta({
        description:
          'The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.',
        deprecated: true,
      })
      .exactOptional(),
    watchIconImageUrl: z.string().meta({ deprecated: true }).exactOptional(),
  })
  .meta({ description: 'Branding properties for images associated with the channel.' })

export type ImageSettings = z.infer<typeof ImageSettingsSchema>

export const WatchSettingsSchema = z
  .object({
    backgroundColor: z
      .string()
      .meta({ description: "The text color for the video watch page's branded area." })
      .exactOptional(),
    featuredPlaylistId: z
      .string()
      .meta({
        description:
          'An ID that uniquely identifies a playlist that displays next to the video player.',
      })
      .exactOptional(),
    textColor: z
      .string()
      .meta({ description: "The background color for the video watch page's branded area." })
      .exactOptional(),
  })
  .meta({ description: 'Branding properties for the watch. All deprecated.' })

export type WatchSettings = z.infer<typeof WatchSettingsSchema>

export const ChannelBrandingSettingsSchema = z
  .object({
    channel: ChannelSettingsSchema.meta({
      description: 'Branding properties for the channel view.',
    }).exactOptional(),
    hints: z
      .array(PropertyValueSchema)
      .meta({ description: 'Additional experimental branding properties.', deprecated: true })
      .exactOptional(),
    image: ImageSettingsSchema.meta({
      description: 'Branding properties for branding images.',
    }).exactOptional(),
    watch: WatchSettingsSchema.meta({
      description: 'Branding properties for the watch page.',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({ description: 'Branding properties of a YouTube channel.' })

export type ChannelBrandingSettings = z.infer<typeof ChannelBrandingSettingsSchema>

export const ChannelContentDetailsSchema = z
  .object({
    relatedPlaylists: z
      .object({
        favorites: z
          .string()
          .meta({
            description:
              'The ID of the playlist that contains the channel"s favorite videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          })
          .exactOptional(),
        likes: z
          .string()
          .meta({
            description:
              'The ID of the playlist that contains the channel"s liked videos. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
          })
          .exactOptional(),
        uploads: z
          .string()
          .meta({
            description:
              'The ID of the playlist that contains the channel"s uploaded videos. Use the videos.insert method to upload new videos and the videos.delete method to delete previously uploaded videos.',
          })
          .exactOptional(),
        watchHistory: z
          .string()
          .meta({
            description:
              'The ID of the playlist that contains the channel"s watch history. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          })
          .exactOptional(),
        watchLater: z
          .string()
          .meta({
            description:
              'The ID of the playlist that contains the channel"s watch later playlist. Use the playlistItems.insert and playlistItems.delete to add or remove items from that list.',
            deprecated: true,
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the content of a channel.' })

export type ChannelContentDetails = z.infer<typeof ChannelContentDetailsSchema>

export const ChannelContentOwnerDetailsSchema = z
  .object({
    contentOwner: z
      .string()
      .meta({ description: 'The ID of the content owner linked to the channel.' })
      .exactOptional(),
    timeLinked: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the channel was linked to the content owner.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
  })

export type ChannelContentOwnerDetails = z.infer<typeof ChannelContentOwnerDetailsSchema>

export const ChannelConversionPingSchema = z
  .object({
    context: z
      .enum(['subscribe', 'unsubscribe', 'cview'])
      .meta({ description: 'Defines the context of the ping.' })
      .exactOptional(),
    conversionUrl: z
      .string()
      .meta({
        description:
          "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
  })

export type ChannelConversionPing = z.infer<typeof ChannelConversionPingSchema>

export const ChannelConversionPingsSchema = z
  .object({
    pings: z
      .array(ChannelConversionPingSchema)
      .meta({
        description:
          'Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
  })

export type ChannelConversionPings = z.infer<typeof ChannelConversionPingsSchema>

export const ChannelLocalizationSchema = z
  .object({
    description: z
      .string()
      .meta({ description: "The localized strings for channel's description." })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: "The localized strings for channel's title." })
      .exactOptional(),
  })
  .meta({ description: 'Channel localization setting' })

export type ChannelLocalization = z.infer<typeof ChannelLocalizationSchema>

export const ChannelSnippetSchema = z
  .object({
    country: z.string().meta({ description: 'The country of the channel.' }).exactOptional(),
    customUrl: z.string().meta({ description: 'The custom url of the channel.' }).exactOptional(),
    defaultLanguage: z
      .string()
      .meta({ description: "The language of the channel's default title and description." })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the channel.' })
      .exactOptional(),
    localized: ChannelLocalizationSchema.meta({
      description: 'Localized title and description, read-only.',
    }).exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the channel was created.' })
      .exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail. When displaying thumbnails in your application, make sure that your code uses the image URLs exactly as they are returned in API responses. For example, your application should not use the http domain instead of the https domain in a URL returned in an API response. Beginning in July 2018, channel thumbnail URLs will only be available in the https domain, which is how the URLs appear in API responses. After that time, you might see broken images in your application if it tries to load YouTube images from the http domain. Thumbnail images might be empty for newly created channels and might take up to one day to populate.',
    }).exactOptional(),
    title: z.string().meta({ description: "The channel's title." }).exactOptional(),
  })
  .meta({
    description: 'Basic details about a channel, including title, description and thumbnails.',
  })

export type ChannelSnippet = z.infer<typeof ChannelSnippetSchema>

export const ChannelStatisticsSchema = z
  .object({
    commentCount: z
      .string()
      .meta({ description: 'The number of comments for the channel.' })
      .exactOptional(),
    hiddenSubscriberCount: z
      .boolean()
      .meta({ description: 'Whether or not the number of subscribers is shown for this user.' })
      .exactOptional(),
    subscriberCount: z
      .string()
      .meta({ description: 'The number of subscribers that the channel has.' })
      .exactOptional(),
    videoCount: z
      .string()
      .meta({ description: 'The number of videos uploaded to the channel.' })
      .exactOptional(),
    viewCount: z
      .string()
      .meta({ description: 'The number of times the channel has been viewed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Statistics about a channel: number of subscribers, number of videos in the channel, etc.',
  })

export type ChannelStatistics = z.infer<typeof ChannelStatisticsSchema>

export const ChannelStatusSchema = z
  .object({
    isLinked: z
      .boolean()
      .meta({
        description:
          "If true, then the user is linked to either a YouTube username or G+ account. Otherwise, the user doesn't have a public YouTube identity.",
      })
      .exactOptional(),
    longUploadsStatus: z
      .enum(['longUploadsUnspecified', 'allowed', 'eligible', 'disallowed'])
      .meta({
        description:
          'The long uploads status of this channel. See https://support.google.com/youtube/answer/71673 for more information.',
      })
      .exactOptional(),
    madeForKids: z.boolean().exactOptional(),
    privacyStatus: z
      .enum(['public', 'unlisted', 'private'])
      .meta({ description: 'Privacy status of the channel.' })
      .exactOptional(),
    selfDeclaredMadeForKids: z.boolean().exactOptional(),
  })
  .meta({ description: 'JSON template for the status part of a channel.' })

export type ChannelStatus = z.infer<typeof ChannelStatusSchema>

export const ChannelTopicDetailsSchema = z
  .object({
    topicCategories: z
      .array(z.string())
      .meta({ description: "A list of Wikipedia URLs that describe the channel's content." })
      .exactOptional(),
    topicIds: z
      .array(z.string())
      .meta({
        description:
          'A list of Freebase topic IDs associated with the channel. You can retrieve information about each topic using the Freebase Topic API.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Freebase topic information related to the channel.' })

export type ChannelTopicDetails = z.infer<typeof ChannelTopicDetailsSchema>

export const ChannelSchema = z
  .object({
    auditDetails: ChannelAuditDetailsSchema.meta({
      description:
        'The auditionDetails object encapsulates channel data that is relevant for YouTube Partners during the audition process.',
    }).exactOptional(),
    brandingSettings: ChannelBrandingSettingsSchema.meta({
      description:
        'The brandingSettings object encapsulates information about the branding of the channel.',
    }).exactOptional(),
    contentDetails: ChannelContentDetailsSchema.meta({
      description:
        "The contentDetails object encapsulates information about the channel's content.",
    }).exactOptional(),
    contentOwnerDetails: ChannelContentOwnerDetailsSchema.meta({
      description:
        'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
    }).exactOptional(),
    conversionPings: ChannelConversionPingsSchema.meta({
      description:
        'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
      deprecated: true,
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the channel.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#channel')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
      })
      .exactOptional(),
    localizations: z
      .record(z.string(), ChannelLocalizationSchema)
      .meta({ description: 'Localizations for different languages' })
      .exactOptional(),
    snippet: ChannelSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.',
    }).exactOptional(),
    statistics: ChannelStatisticsSchema.meta({
      description: 'The statistics object encapsulates statistics for the channel.',
    }).exactOptional(),
    status: ChannelStatusSchema.meta({
      description:
        'The status object encapsulates information about the privacy status of the channel.',
    }).exactOptional(),
    topicDetails: ChannelTopicDetailsSchema.meta({
      description:
        'The topicDetails object encapsulates information about Freebase topics associated with the channel.',
    }).exactOptional(),
  })
  .meta({ description: 'A *channel* resource contains information about a YouTube channel.' })

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelBannerResourceSchema = z
  .object({
    etag: z.string().exactOptional(),
    kind: z
      .string()
      .default('youtube#channelBannerResource')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelBannerResource".',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of this banner image.' }).exactOptional(),
  })
  .meta({
    description: 'A channel banner returned as the response to a channel_banner.insert call.',
  })

export type ChannelBannerResource = z.infer<typeof ChannelBannerResourceSchema>

export const ChannelListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z.array(ChannelSchema).exactOptional(),
  kind: z
    .string()
    .default('youtube#channelListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channelListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type ChannelListResponse = z.infer<typeof ChannelListResponseSchema>

export const ChannelProfileDetailsSchema = z.object({
  channelId: z.string().meta({ description: 'The YouTube channel ID.' }).exactOptional(),
  channelUrl: z.string().meta({ description: "The channel's URL." }).exactOptional(),
  displayName: z.string().meta({ description: "The channel's display name." }).exactOptional(),
  profileImageUrl: z.string().meta({ description: "The channels's avatar URL." }).exactOptional(),
})

export type ChannelProfileDetails = z.infer<typeof ChannelProfileDetailsSchema>

export const ChannelSectionContentDetailsSchema = z
  .object({
    channels: z
      .array(z.string())
      .meta({ description: 'The channel ids for type multiple_channels.' })
      .exactOptional(),
    playlists: z
      .array(z.string())
      .meta({
        description:
          'The playlist ids for type single_playlist and multiple_playlists. For singlePlaylist, only one playlistId is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a channelsection, including playlists and channels.' })

export type ChannelSectionContentDetails = z.infer<typeof ChannelSectionContentDetailsSchema>

export const ChannelSectionLocalizationSchema = z
  .object({
    title: z
      .string()
      .meta({ description: "The localized strings for channel section's title.", deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'ChannelSection localization setting' })

export type ChannelSectionLocalization = z.infer<typeof ChannelSectionLocalizationSchema>

export const ChannelSectionSnippetSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the channel that published the channel section.',
      })
      .exactOptional(),
    defaultLanguage: z
      .string()
      .meta({
        description: "The language of the channel section's default title and description.",
        deprecated: true,
      })
      .exactOptional(),
    localized: ChannelSectionLocalizationSchema.meta({
      description: 'Localized title, read-only.',
      deprecated: true,
    }).exactOptional(),
    position: z
      .uint32()
      .meta({ description: 'The position of the channel section in the channel.' })
      .exactOptional(),
    style: z
      .enum(['channelsectionStyleUnspecified', 'horizontalRow', 'verticalList'])
      .meta({ description: 'The style of the channel section.', deprecated: true })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: "The channel section's title for multiple_playlists and multiple_channels.",
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of the channel section.' })
      .exactOptional(),
  })
  .meta({
    description: 'Basic details about a channel section, including title, style and position.',
  })

export type ChannelSectionSnippet = z.infer<typeof ChannelSectionSnippetSchema>

export const ChannelSectionTargetingSchema = z
  .object({
    countries: z
      .array(z.string())
      .meta({ description: 'The country the channel section is targeting.', deprecated: true })
      .exactOptional(),
    languages: z
      .array(z.string())
      .meta({ description: 'The language the channel section is targeting.', deprecated: true })
      .exactOptional(),
    regions: z
      .array(z.string())
      .meta({ description: 'The region the channel section is targeting.', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'ChannelSection targeting setting.' })

export type ChannelSectionTargeting = z.infer<typeof ChannelSectionTargetingSchema>

export const ChannelSectionSchema = z.object({
  contentDetails: ChannelSectionContentDetailsSchema.meta({
    description:
      'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
  }).exactOptional(),
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID that YouTube uses to uniquely identify the channel section.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#channelSection')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
    })
    .exactOptional(),
  localizations: z
    .record(z.string(), ChannelSectionLocalizationSchema)
    .meta({ description: 'Localizations for different languages', deprecated: true })
    .exactOptional(),
  snippet: ChannelSectionSnippetSchema.meta({
    description:
      'The snippet object contains basic details about the channel section, such as its type, style and title.',
  }).exactOptional(),
  targeting: ChannelSectionTargetingSchema.meta({
    description:
      'The targeting object contains basic targeting settings about the channel section.',
    deprecated: true,
  }).exactOptional(),
})

export type ChannelSection = z.infer<typeof ChannelSectionSchema>

export const ChannelSectionListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(ChannelSectionSchema)
    .meta({ description: 'A list of ChannelSections that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#channelSectionListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSectionListResponse".',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type ChannelSectionListResponse = z.infer<typeof ChannelSectionListResponseSchema>

export const ChannelToStoreLinkDetailsBillingDetailsSchema = z
  .object({
    billingStatus: z
      .enum([
        'billingStatusUnspecified',
        'billingStatusPending',
        'billingStatusActive',
        'billingStatusInactive',
      ])
      .meta({ description: 'The current billing profile status.' })
      .exactOptional(),
  })
  .meta({ description: 'Information specific to billing.' })

export type ChannelToStoreLinkDetailsBillingDetails = z.infer<
  typeof ChannelToStoreLinkDetailsBillingDetailsSchema
>

export const ChannelToStoreLinkDetailsSchema = z
  .object({
    billingDetails: ChannelToStoreLinkDetailsBillingDetailsSchema.meta({
      description: 'Information specific to billing (read-only).',
    }).exactOptional(),
    merchantId: z
      .string()
      .meta({ description: 'Google Merchant Center id of the store.' })
      .exactOptional(),
    storeName: z.string().meta({ description: 'Name of the store.' }).exactOptional(),
    storeUrl: z.string().meta({ description: 'Landing page of the store.' }).exactOptional(),
  })
  .meta({
    description:
      'Information specific to a store on a merchandising platform linked to a YouTube channel.',
  })

export type ChannelToStoreLinkDetails = z.infer<typeof ChannelToStoreLinkDetailsSchema>

export const CommentSnippetAuthorChannelIdSchema = z
  .object({ value: z.string().exactOptional() })
  .meta({ description: "The id of the author's YouTube channel, if any." })

export type CommentSnippetAuthorChannelId = z.infer<typeof CommentSnippetAuthorChannelIdSchema>

export const CommentSnippetSchema = z
  .object({
    authorChannelId: CommentSnippetAuthorChannelIdSchema.exactOptional(),
    authorChannelUrl: z
      .string()
      .meta({ description: "Link to the author's YouTube channel, if any." })
      .exactOptional(),
    authorDisplayName: z
      .string()
      .meta({ description: 'The name of the user who posted the comment.' })
      .exactOptional(),
    authorProfileImageUrl: z
      .string()
      .meta({ description: 'The URL for the avatar of the user who posted the comment.' })
      .exactOptional(),
    canRate: z
      .boolean()
      .meta({ description: 'Whether the current viewer can rate this comment.' })
      .exactOptional(),
    channelId: z
      .string()
      .meta({
        description:
          "The id of the corresponding YouTube channel. In case of a channel comment this is the channel the comment refers to. In case of a video comment it's the video's channel.",
      })
      .exactOptional(),
    likeCount: z
      .uint32()
      .meta({ description: 'The total number of likes this comment has received.' })
      .exactOptional(),
    moderationStatus: z
      .enum(['published', 'heldForReview', 'likelySpam', 'rejected'])
      .meta({
        description:
          "The comment's moderation status. Will not be set if the comments were requested through the id filter.",
      })
      .exactOptional(),
    parentId: z
      .string()
      .meta({ description: 'The unique id of the parent comment, only set for replies.' })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the comment was originally published.' })
      .exactOptional(),
    textDisplay: z
      .string()
      .meta({
        description:
          "The comment's text. The format is either plain text or HTML dependent on what has been requested. Even the plain text representation may differ from the text originally posted in that it may replace video links with video titles etc.",
      })
      .exactOptional(),
    textOriginal: z
      .string()
      .meta({
        description:
          "The comment's original raw text as initially posted or last updated. The original text will only be returned if it is accessible to the viewer, which is only guaranteed if the viewer is the comment's author.",
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the comment was last updated.' })
      .exactOptional(),
    videoId: z
      .string()
      .meta({ description: 'The ID of the video the comment refers to, if any.' })
      .exactOptional(),
    viewerRating: z
      .enum(['none', 'like', 'dislike'])
      .meta({
        description:
          'The rating the viewer has given to this comment. For the time being this will never return RATE_TYPE_DISLIKE and instead return RATE_TYPE_NONE. This may change in the future.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic details about a comment, such as its author and text.' })

export type CommentSnippet = z.infer<typeof CommentSnippetSchema>

export const CommentSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the comment.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#comment')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
      })
      .exactOptional(),
    snippet: CommentSnippetSchema.meta({
      description: 'The snippet object contains basic details about the comment.',
    }).exactOptional(),
  })
  .meta({ description: 'A *comment* represents a single YouTube comment.' })

export type Comment = z.infer<typeof CommentSchema>

export const CommentListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(CommentSchema)
    .meta({ description: 'A list of comments that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#commentListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#commentListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type CommentListResponse = z.infer<typeof CommentListResponseSchema>

export const CommentThreadRepliesSchema = z
  .object({
    comments: z
      .array(CommentSchema)
      .meta({
        description:
          'A limited number of replies. Unless the number of replies returned equals total_reply_count in the snippet the returned replies are only a subset of the total number of replies.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Comments written in (direct or indirect) reply to the top level comment.' })

export type CommentThreadReplies = z.infer<typeof CommentThreadRepliesSchema>

export const CommentThreadSnippetSchema = z
  .object({
    canReply: z
      .boolean()
      .meta({
        description:
          'Whether the current viewer of the thread can reply to it. This is viewer specific - other viewers may see a different value for this field.',
      })
      .exactOptional(),
    channelId: z
      .string()
      .meta({
        description:
          "The YouTube channel the comments in the thread refer to or the channel with the video the comments refer to. If video_id isn't set the comments refer to the channel itself.",
      })
      .exactOptional(),
    isPublic: z
      .boolean()
      .meta({
        description:
          'Whether the thread (and therefore all its comments) is visible to all YouTube users.',
      })
      .exactOptional(),
    topLevelComment: CommentSchema.meta({
      description: 'The top level comment of this thread.',
    }).exactOptional(),
    totalReplyCount: z
      .uint32()
      .meta({ description: 'The total number of replies (not including the top level comment).' })
      .exactOptional(),
    videoId: z
      .string()
      .meta({
        description:
          'The ID of the video the comments refer to, if any. No video_id implies a channel discussion comment.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic details about a comment thread.' })

export type CommentThreadSnippet = z.infer<typeof CommentThreadSnippetSchema>

export const CommentThreadSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the comment thread.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#commentThread')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
      })
      .exactOptional(),
    replies: CommentThreadRepliesSchema.meta({
      description:
        'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
    }).exactOptional(),
    snippet: CommentThreadSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the comment thread and also the top level comment.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *comment thread* represents information that applies to a top level comment and all its replies. It can also include the top level comment itself and some of the replies.',
  })

export type CommentThread = z.infer<typeof CommentThreadSchema>

export const CommentThreadListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(CommentThreadSchema)
    .meta({ description: 'A list of comment threads that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#commentThreadListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThreadListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type CommentThreadListResponse = z.infer<typeof CommentThreadListResponseSchema>

export const ContentRatingSchema = z
  .object({
    acbRating: z
      .enum([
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
      ])
      .meta({
        description:
          "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
      })
      .exactOptional(),
    agcomRating: z
      .enum(['agcomUnspecified', 'agcomT', 'agcomVm14', 'agcomVm18', 'agcomUnrated'])
      .meta({
        description:
          "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
      })
      .exactOptional(),
    anatelRating: z
      .enum([
        'anatelUnspecified',
        'anatelF',
        'anatelI',
        'anatelI7',
        'anatelI10',
        'anatelI12',
        'anatelR',
        'anatelA',
        'anatelUnrated',
      ])
      .meta({
        description:
          "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
      })
      .exactOptional(),
    bbfcRating: z
      .enum([
        'bbfcUnspecified',
        'bbfcU',
        'bbfcPg',
        'bbfc12a',
        'bbfc12',
        'bbfc15',
        'bbfc18',
        'bbfcR18',
        'bbfcUnrated',
      ])
      .meta({ description: "The video's British Board of Film Classification (BBFC) rating." })
      .exactOptional(),
    bfvcRating: z
      .enum([
        'bfvcUnspecified',
        'bfvcG',
        'bfvcE',
        'bfvc13',
        'bfvc15',
        'bfvc18',
        'bfvc20',
        'bfvcB',
        'bfvcUnrated',
      ])
      .meta({ description: "The video's rating from Thailand's Board of Film and Video Censors." })
      .exactOptional(),
    bmukkRating: z
      .enum([
        'bmukkUnspecified',
        'bmukkAa',
        'bmukk6',
        'bmukk8',
        'bmukk10',
        'bmukk12',
        'bmukk14',
        'bmukk16',
        'bmukkUnrated',
      ])
      .meta({
        description:
          "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
      })
      .exactOptional(),
    catvRating: z
      .enum([
        'catvUnspecified',
        'catvC',
        'catvC8',
        'catvG',
        'catvPg',
        'catv14plus',
        'catv18plus',
        'catvUnrated',
        'catvE',
      ])
      .meta({
        description:
          "Rating system for Canadian TV - Canadian TV Classification System The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
      })
      .exactOptional(),
    catvfrRating: z
      .enum([
        'catvfrUnspecified',
        'catvfrG',
        'catvfr8plus',
        'catvfr13plus',
        'catvfr16plus',
        'catvfr18plus',
        'catvfrUnrated',
        'catvfrE',
      ])
      .meta({
        description:
          "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the Canadian Broadcast Standards Council website.",
      })
      .exactOptional(),
    cbfcRating: z
      .enum([
        'cbfcUnspecified',
        'cbfcU',
        'cbfcUA',
        'cbfcUA7plus',
        'cbfcUA13plus',
        'cbfcUA16plus',
        'cbfcA',
        'cbfcS',
        'cbfcUnrated',
      ])
      .meta({
        description: "The video's Central Board of Film Certification (CBFC - India) rating.",
      })
      .exactOptional(),
    cccRating: z
      .enum(['cccUnspecified', 'cccTe', 'ccc6', 'ccc14', 'ccc18', 'ccc18v', 'ccc18s', 'cccUnrated'])
      .meta({ description: "The video's Consejo de Calificación Cinematográfica (Chile) rating." })
      .exactOptional(),
    cceRating: z
      .enum([
        'cceUnspecified',
        'cceM4',
        'cceM6',
        'cceM12',
        'cceM16',
        'cceM18',
        'cceUnrated',
        'cceM14',
      ])
      .meta({
        description:
          "The video's rating from Portugal's Comissão de Classificação de Espect´culos.",
      })
      .exactOptional(),
    chfilmRating: z
      .enum([
        'chfilmUnspecified',
        'chfilm0',
        'chfilm6',
        'chfilm12',
        'chfilm16',
        'chfilm18',
        'chfilmUnrated',
      ])
      .meta({ description: "The video's rating in Switzerland." })
      .exactOptional(),
    chvrsRating: z
      .enum([
        'chvrsUnspecified',
        'chvrsG',
        'chvrsPg',
        'chvrs14a',
        'chvrs18a',
        'chvrsR',
        'chvrsE',
        'chvrsUnrated',
      ])
      .meta({ description: "The video's Canadian Home Video Rating System (CHVRS) rating." })
      .exactOptional(),
    cicfRating: z
      .enum(['cicfUnspecified', 'cicfE', 'cicfKtEa', 'cicfKntEna', 'cicfUnrated'])
      .meta({
        description: "The video's rating from the Commission de Contrôle des Films (Belgium).",
      })
      .exactOptional(),
    cnaRating: z
      .enum(['cnaUnspecified', 'cnaAp', 'cna12', 'cna15', 'cna18', 'cna18plus', 'cnaUnrated'])
      .meta({
        description:
          "The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).",
      })
      .exactOptional(),
    cncRating: z
      .enum([
        'cncUnspecified',
        'cncT',
        'cnc10',
        'cnc12',
        'cnc16',
        'cnc18',
        'cncE',
        'cncInterdiction',
        'cncUnrated',
      ])
      .meta({
        description: 'Rating system in France - Commission de classification cinematographique',
      })
      .exactOptional(),
    csaRating: z
      .enum([
        'csaUnspecified',
        'csaT',
        'csa10',
        'csa12',
        'csa16',
        'csa18',
        'csaInterdiction',
        'csaUnrated',
      ])
      .meta({
        description:
          "The video's rating from France's Conseil supérieur de l’audiovisuel, which rates broadcast content.",
      })
      .exactOptional(),
    cscfRating: z
      .enum([
        'cscfUnspecified',
        'cscfAl',
        'cscfA',
        'cscf6',
        'cscf9',
        'cscf12',
        'cscf16',
        'cscf18',
        'cscfUnrated',
      ])
      .meta({
        description:
          "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
      })
      .exactOptional(),
    czfilmRating: z
      .enum(['czfilmUnspecified', 'czfilmU', 'czfilm12', 'czfilm14', 'czfilm18', 'czfilmUnrated'])
      .meta({ description: "The video's rating in the Czech Republic." })
      .exactOptional(),
    djctqRating: z
      .enum([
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
      ])
      .meta({
        description:
          "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCQT - Brazil) rating.",
      })
      .exactOptional(),
    djctqRatingReasons: z
      .array(
        z.enum([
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
      )
      .meta({
        description: 'Reasons that explain why the video received its DJCQT (Brazil) rating.',
      })
      .exactOptional(),
    ecbmctRating: z
      .enum([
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
      ])
      .meta({
        description:
          'Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism',
      })
      .exactOptional(),
    eefilmRating: z
      .enum([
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
      ])
      .meta({ description: "The video's rating in Estonia." })
      .exactOptional(),
    egfilmRating: z
      .enum(['egfilmUnspecified', 'egfilmGn', 'egfilm18', 'egfilmBn', 'egfilmUnrated'])
      .meta({ description: "The video's rating in Egypt." })
      .exactOptional(),
    eirinRating: z
      .enum([
        'eirinUnspecified',
        'eirinG',
        'eirinPg12',
        'eirinR15plus',
        'eirinR18plus',
        'eirinUnrated',
      ])
      .meta({
        description: "The video's Eirin (映倫) rating. Eirin is the Japanese rating system.",
      })
      .exactOptional(),
    fcbmRating: z
      .enum([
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
      ])
      .meta({ description: "The video's rating from Malaysia's Film Censorship Board." })
      .exactOptional(),
    fcoRating: z
      .enum(['fcoUnspecified', 'fcoI', 'fcoIia', 'fcoIib', 'fcoIi', 'fcoIii', 'fcoUnrated'])
      .meta({
        description:
          "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
      })
      .exactOptional(),
    fmocRating: z
      .enum([
        'fmocUnspecified',
        'fmocU',
        'fmoc10',
        'fmoc12',
        'fmoc16',
        'fmoc18',
        'fmocE',
        'fmocUnrated',
      ])
      .meta({
        description:
          'This property has been deprecated. Use the contentDetails.contentRating.cncRating instead.',
        deprecated: true,
      })
      .exactOptional(),
    fpbRating: z
      .enum([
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
      ])
      .meta({ description: "The video's rating from South Africa's Film and Publication Board." })
      .exactOptional(),
    fpbRatingReasons: z
      .array(
        z.enum([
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
      )
      .meta({
        description: 'Reasons that explain why the video received its FPB (South Africa) rating.',
      })
      .exactOptional(),
    fskRating: z
      .enum(['fskUnspecified', 'fsk0', 'fsk6', 'fsk12', 'fsk16', 'fsk18', 'fskUnrated'])
      .meta({
        description:
          "The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.",
      })
      .exactOptional(),
    grfilmRating: z
      .enum([
        'grfilmUnspecified',
        'grfilmK',
        'grfilmE',
        'grfilmK12',
        'grfilmK13',
        'grfilmK15',
        'grfilmK17',
        'grfilmK18',
        'grfilmUnrated',
      ])
      .meta({ description: "The video's rating in Greece." })
      .exactOptional(),
    icaaRating: z
      .enum([
        'icaaUnspecified',
        'icaaApta',
        'icaa7',
        'icaa12',
        'icaa13',
        'icaa16',
        'icaa18',
        'icaaX',
        'icaaUnrated',
      ])
      .meta({
        description:
          "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
      })
      .exactOptional(),
    ifcoRating: z
      .enum([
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
      ])
      .meta({
        description:
          "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the IFCO website for more information.",
      })
      .exactOptional(),
    ilfilmRating: z
      .enum([
        'ilfilmUnspecified',
        'ilfilmAa',
        'ilfilm12',
        'ilfilm14',
        'ilfilm16',
        'ilfilm18',
        'ilfilmUnrated',
      ])
      .meta({ description: "The video's rating in Israel." })
      .exactOptional(),
    incaaRating: z
      .enum([
        'incaaUnspecified',
        'incaaAtp',
        'incaaSam13',
        'incaaSam16',
        'incaaSam18',
        'incaaC',
        'incaaUnrated',
      ])
      .meta({
        description:
          "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
      })
      .exactOptional(),
    kfcbRating: z
      .enum(['kfcbUnspecified', 'kfcbG', 'kfcbPg', 'kfcb16plus', 'kfcbR', 'kfcbUnrated'])
      .meta({ description: "The video's rating from the Kenya Film Classification Board." })
      .exactOptional(),
    kijkwijzerRating: z
      .enum([
        'kijkwijzerUnspecified',
        'kijkwijzerAl',
        'kijkwijzer6',
        'kijkwijzer9',
        'kijkwijzer12',
        'kijkwijzer16',
        'kijkwijzer18',
        'kijkwijzerUnrated',
      ])
      .meta({
        description:
          "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
      })
      .exactOptional(),
    kmrbRating: z
      .enum([
        'kmrbUnspecified',
        'kmrbAll',
        'kmrb12plus',
        'kmrb15plus',
        'kmrbTeenr',
        'kmrbR',
        'kmrbUnrated',
      ])
      .meta({
        description:
          "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
      })
      .exactOptional(),
    lsfRating: z
      .enum([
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
      ])
      .meta({ description: "The video's rating from Indonesia's Lembaga Sensor Film." })
      .exactOptional(),
    mccaaRating: z
      .enum([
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
      ])
      .meta({ description: "The video's rating from Malta's Film Age-Classification Board." })
      .exactOptional(),
    mccypRating: z
      .enum(['mccypUnspecified', 'mccypA', 'mccyp7', 'mccyp11', 'mccyp15', 'mccypUnrated'])
      .meta({
        description:
          "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
      })
      .exactOptional(),
    mcstRating: z
      .enum([
        'mcstUnspecified',
        'mcstP',
        'mcst0',
        'mcstC13',
        'mcstC16',
        'mcst16plus',
        'mcstC18',
        'mcstGPg',
        'mcstUnrated',
      ])
      .meta({ description: "The video's rating system for Vietnam - MCST" })
      .exactOptional(),
    mdaRating: z
      .enum([
        'mdaUnspecified',
        'mdaG',
        'mdaPg',
        'mdaPg13',
        'mdaNc16',
        'mdaM18',
        'mdaR21',
        'mdaUnrated',
      ])
      .meta({
        description:
          "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, it's Board of Film Censors (BFC).",
      })
      .exactOptional(),
    medietilsynetRating: z
      .enum([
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
      ])
      .meta({
        description: "The video's rating from Medietilsynet, the Norwegian Media Authority.",
      })
      .exactOptional(),
    mekuRating: z
      .enum(['mekuUnspecified', 'mekuS', 'meku7', 'meku12', 'meku16', 'meku18', 'mekuUnrated'])
      .meta({
        description:
          "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
      })
      .exactOptional(),
    menaMpaaRating: z
      .enum([
        'menaMpaaUnspecified',
        'menaMpaaG',
        'menaMpaaPg',
        'menaMpaaPg13',
        'menaMpaaR',
        'menaMpaaUnrated',
      ])
      .meta({
        description:
          'The rating system for MENA countries, a clone of MPAA. It is needed to prevent titles go live w/o additional QC check, since some of them can be inappropriate for the countries at all. See b/33408548 for more details.',
      })
      .exactOptional(),
    mibacRating: z
      .enum([
        'mibacUnspecified',
        'mibacT',
        'mibacVap',
        'mibacVm6',
        'mibacVm12',
        'mibacVm14',
        'mibacVm16',
        'mibacVm18',
        'mibacUnrated',
      ])
      .meta({
        description:
          "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
      })
      .exactOptional(),
    mocRating: z
      .enum([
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
      ])
      .meta({ description: "The video's Ministerio de Cultura (Colombia) rating." })
      .exactOptional(),
    moctwRating: z
      .enum([
        'moctwUnspecified',
        'moctwG',
        'moctwP',
        'moctwPg',
        'moctwR',
        'moctwUnrated',
        'moctwR12',
        'moctwR15',
      ])
      .meta({ description: "The video's rating from Taiwan's Ministry of Culture (文化部)." })
      .exactOptional(),
    mpaaRating: z
      .enum([
        'mpaaUnspecified',
        'mpaaG',
        'mpaaPg',
        'mpaaPg13',
        'mpaaR',
        'mpaaNc17',
        'mpaaX',
        'mpaaUnrated',
      ])
      .meta({ description: "The video's Motion Picture Association of America (MPAA) rating." })
      .exactOptional(),
    mpaatRating: z
      .enum(['mpaatUnspecified', 'mpaatGb', 'mpaatRb'])
      .meta({
        description:
          'The rating system for trailer, DVD, and Ad in the US. See http://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html.',
      })
      .exactOptional(),
    mtrcbRating: z
      .enum([
        'mtrcbUnspecified',
        'mtrcbG',
        'mtrcbPg',
        'mtrcbR13',
        'mtrcbR16',
        'mtrcbR18',
        'mtrcbX',
        'mtrcbUnrated',
      ])
      .meta({
        description:
          "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
      })
      .exactOptional(),
    nbcRating: z
      .enum([
        'nbcUnspecified',
        'nbcG',
        'nbcPg',
        'nbc12plus',
        'nbc15plus',
        'nbc18plus',
        'nbc18plusr',
        'nbcPu',
        'nbcUnrated',
      ])
      .meta({
        description: "The video's rating from the Maldives National Bureau of Classification.",
      })
      .exactOptional(),
    nbcplRating: z
      .enum([
        'nbcplUnspecified',
        'nbcplI',
        'nbcplIi',
        'nbcplIii',
        'nbcplIv',
        'nbcpl18plus',
        'nbcplUnrated',
      ])
      .meta({ description: "The video's rating in Poland." })
      .exactOptional(),
    nfrcRating: z
      .enum(['nfrcUnspecified', 'nfrcA', 'nfrcB', 'nfrcC', 'nfrcD', 'nfrcX', 'nfrcUnrated'])
      .meta({ description: "The video's rating from the Bulgarian National Film Center." })
      .exactOptional(),
    nfvcbRating: z
      .enum([
        'nfvcbUnspecified',
        'nfvcbG',
        'nfvcbPg',
        'nfvcb12',
        'nfvcb12a',
        'nfvcb15',
        'nfvcb18',
        'nfvcbRe',
        'nfvcbUnrated',
      ])
      .meta({
        description: "The video's rating from Nigeria's National Film and Video Censors Board.",
      })
      .exactOptional(),
    nkclvRating: z
      .enum([
        'nkclvUnspecified',
        'nkclvU',
        'nkclv7plus',
        'nkclv12plus',
        'nkclv16plus',
        'nkclv18plus',
        'nkclvUnrated',
      ])
      .meta({
        description:
          "The video's rating from the Nacionãlais Kino centrs (National Film Centre of Latvia).",
      })
      .exactOptional(),
    nmcRating: z
      .enum([
        'nmcUnspecified',
        'nmcG',
        'nmcPg',
        'nmcPg13',
        'nmcPg15',
        'nmc15plus',
        'nmc18plus',
        'nmc18tc',
        'nmcUnrated',
      ])
      .meta({ description: 'The National Media Council ratings system for United Arab Emirates.' })
      .exactOptional(),
    oflcRating: z
      .enum([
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
      ])
      .meta({
        description:
          "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
      })
      .exactOptional(),
    pefilmRating: z
      .enum(['pefilmUnspecified', 'pefilmPt', 'pefilmPg', 'pefilm14', 'pefilm18', 'pefilmUnrated'])
      .meta({ description: "The video's rating in Peru." })
      .exactOptional(),
    rcnofRating: z
      .enum([
        'rcnofUnspecified',
        'rcnofI',
        'rcnofIi',
        'rcnofIii',
        'rcnofIv',
        'rcnofV',
        'rcnofVi',
        'rcnofUnrated',
      ])
      .meta({
        description:
          "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
      })
      .exactOptional(),
    resorteviolenciaRating: z
      .enum([
        'resorteviolenciaUnspecified',
        'resorteviolenciaA',
        'resorteviolenciaB',
        'resorteviolenciaC',
        'resorteviolenciaD',
        'resorteviolenciaE',
        'resorteviolenciaUnrated',
      ])
      .meta({ description: "The video's rating in Venezuela." })
      .exactOptional(),
    rtcRating: z
      .enum(['rtcUnspecified', 'rtcAa', 'rtcA', 'rtcB', 'rtcB15', 'rtcC', 'rtcD', 'rtcUnrated'])
      .meta({
        description:
          "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
      })
      .exactOptional(),
    rteRating: z
      .enum(['rteUnspecified', 'rteGa', 'rteCh', 'rtePs', 'rteMa', 'rteUnrated'])
      .meta({ description: "The video's rating from Ireland's Raidió Teilifís Éireann." })
      .exactOptional(),
    russiaRating: z
      .enum([
        'russiaUnspecified',
        'russia0',
        'russia6',
        'russia12',
        'russia16',
        'russia18',
        'russiaUnrated',
      ])
      .meta({
        description:
          "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
      })
      .exactOptional(),
    skfilmRating: z
      .enum(['skfilmUnspecified', 'skfilmG', 'skfilmP2', 'skfilmP5', 'skfilmP8', 'skfilmUnrated'])
      .meta({ description: "The video's rating in Slovakia." })
      .exactOptional(),
    smaisRating: z
      .enum([
        'smaisUnspecified',
        'smaisL',
        'smais7',
        'smais12',
        'smais14',
        'smais16',
        'smais18',
        'smaisUnrated',
      ])
      .meta({ description: "The video's rating in Iceland." })
      .exactOptional(),
    smsaRating: z
      .enum(['smsaUnspecified', 'smsaA', 'smsa7', 'smsa11', 'smsa15', 'smsaUnrated'])
      .meta({
        description: "The video's rating from Statens medieråd (Sweden's National Media Council).",
      })
      .exactOptional(),
    tvpgRating: z
      .enum([
        'tvpgUnspecified',
        'tvpgY',
        'tvpgY7',
        'tvpgY7Fv',
        'tvpgG',
        'tvpgPg',
        'pg14',
        'tvpgMa',
        'tvpgUnrated',
      ])
      .meta({ description: "The video's TV Parental Guidelines (TVPG) rating." })
      .exactOptional(),
    ytRating: z
      .enum(['ytUnspecified', 'ytAgeRestricted'])
      .meta({ description: 'A rating that YouTube uses to identify age-restricted content.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Ratings schemes. The country-specific ratings are mostly for movies and shows. LINT.IfChange',
  })

export type ContentRating = z.infer<typeof ContentRatingSchema>

export const CuepointSchema = z
  .object({
    cueType: z.enum(['cueTypeUnspecified', 'cueTypeAd']).exactOptional(),
    durationSecs: z
      .uint32()
      .meta({ description: 'The duration of this cuepoint.' })
      .exactOptional(),
    etag: z.string().exactOptional(),
    id: z.string().meta({ description: 'The identifier for cuepoint resource.' }).exactOptional(),
    insertionOffsetTimeMs: z
      .string()
      .meta({
        description:
          'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
      })
      .exactOptional(),
    walltimeMs: z
      .string()
      .meta({
        description:
          'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Note that there may be a 5-second end-point resolution issue. For instance, if a cuepoint comes in for 22:03:27, we may stuff the cuepoint into 22:03:25 or 22:03:30, depending. This is an artifact of HLS.',
  })

export type Cuepoint = z.infer<typeof CuepointSchema>

export const CuepointScheduleSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'This field is semantically required. If it is set false or not set, other fields in this message will be ignored.',
      })
      .exactOptional(),
    pauseAdsUntil: z
      .string()
      .meta({
        description:
          'If set, automatic cuepoint insertion is paused until this timestamp ("No Ad Zone"). The value is specified in ISO 8601 format.',
      })
      .exactOptional(),
    repeatIntervalSecs: z
      .int32()
      .meta({
        description:
          'Interval frequency in seconds that api uses to insert cuepoints automatically.',
      })
      .exactOptional(),
    scheduleStrategy: z
      .enum(['scheduleStrategyUnspecified', 'concurrent', 'nonConcurrent'])
      .meta({ description: 'The strategy to use when scheduling cuepoints.' })
      .exactOptional(),
  })
  .meta({ description: 'Schedule to insert cuepoints into a broadcast by ads automator.' })

export type CuepointSchedule = z.infer<typeof CuepointScheduleSchema>

export const GeoPointSchema = z
  .object({
    altitude: z
      .number()
      .meta({ description: 'Altitude above the reference ellipsoid, in meters.' })
      .exactOptional(),
    latitude: z.number().meta({ description: 'Latitude in degrees.' }).exactOptional(),
    longitude: z.number().meta({ description: 'Longitude in degrees.' }).exactOptional(),
  })
  .meta({ description: 'Geographical coordinates of a point, in WGS84.' })

export type GeoPoint = z.infer<typeof GeoPointSchema>

export const I18nLanguageSnippetSchema = z
  .object({
    hl: z
      .string()
      .meta({ description: 'A short BCP-47 code that uniquely identifies a language.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The human-readable name of the language in the language itself.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Basic details about an i18n language, such as language code and human-readable name.',
  })

export type I18nLanguageSnippet = z.infer<typeof I18nLanguageSnippetSchema>

export const I18nLanguageSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the i18n language.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#i18nLanguage')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguage".',
      })
      .exactOptional(),
    snippet: I18nLanguageSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the i18n language, such as language code and human-readable name.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An *i18nLanguage* resource identifies a UI language currently supported by YouTube.',
  })

export type I18nLanguage = z.infer<typeof I18nLanguageSchema>

export const I18nLanguageListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({ description: 'Serialized EventId of the request which produced this response.' })
    .exactOptional(),
  items: z
    .array(I18nLanguageSchema)
    .meta({
      description:
        'A list of supported i18n languages. In this map, the i18n language ID is the map key, and its value is the corresponding i18nLanguage resource.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#i18nLanguageListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nLanguageListResponse".',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.' })
    .exactOptional(),
})

export type I18nLanguageListResponse = z.infer<typeof I18nLanguageListResponseSchema>

export const I18nRegionSnippetSchema = z
  .object({
    gl: z
      .string()
      .meta({ description: 'The region code as a 2-letter ISO country code.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The human-readable name of the region.' })
      .exactOptional(),
  })
  .meta({
    description: 'Basic details about an i18n region, such as region code and human-readable name.',
  })

export type I18nRegionSnippet = z.infer<typeof I18nRegionSnippetSchema>

export const I18nRegionSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the i18n region.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#i18nRegion')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegion".',
      })
      .exactOptional(),
    snippet: I18nRegionSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the i18n region, such as region code and human-readable name.',
    }).exactOptional(),
  })
  .meta({ description: 'A *i18nRegion* resource identifies a region where YouTube is available.' })

export type I18nRegion = z.infer<typeof I18nRegionSchema>

export const I18nRegionListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(I18nRegionSchema)
    .meta({
      description:
        'A list of regions where YouTube is available. In this map, the i18n region ID is the map key, and its value is the corresponding i18nRegion resource.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#i18nRegionListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#i18nRegionListResponse".',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type I18nRegionListResponse = z.infer<typeof I18nRegionListResponseSchema>

export const InvideoPositionSchema = z
  .object({
    cornerPosition: z
      .enum(['topLeft', 'topRight', 'bottomLeft', 'bottomRight'])
      .meta({
        description: 'Describes in which corner of the video the visual widget will appear.',
      })
      .exactOptional(),
    type: z.literal('corner').meta({ description: 'Defines the position type.' }).exactOptional(),
  })
  .meta({
    description:
      'Describes the spatial position of a visual widget inside a video. It is a union of various position types, out of which only will be set one.',
  })

export type InvideoPosition = z.infer<typeof InvideoPositionSchema>

export const InvideoTimingSchema = z
  .object({
    durationMs: z
      .string()
      .meta({
        description:
          'Defines the duration in milliseconds for which the promotion should be displayed. If missing, the client should use the default.',
      })
      .exactOptional(),
    offsetMs: z
      .string()
      .meta({
        description:
          'Defines the time at which the promotion will appear. Depending on the value of type the value of the offsetMs field will represent a time offset from the start or from the end of the video, expressed in milliseconds.',
      })
      .exactOptional(),
    type: z
      .enum(['offsetFromStart', 'offsetFromEnd'])
      .meta({
        description:
          'Describes a timing type. If the value is offsetFromStart, then the offsetMs field represents an offset from the start of the video. If the value is offsetFromEnd, then the offsetMs field represents an offset from the end of the video.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a temporal position of a visual widget inside a video.' })

export type InvideoTiming = z.infer<typeof InvideoTimingSchema>

export const InvideoBrandingSchema = z
  .object({
    imageBytes: z
      .string()
      .meta({
        description: 'The bytes the uploaded image. Only used in api to youtube communication.',
      })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description: 'The url of the uploaded image. Only used in apiary to api communication.',
      })
      .exactOptional(),
    position: InvideoPositionSchema.meta({
      description:
        'The spatial position within the video where the branding watermark will be displayed.',
    }).exactOptional(),
    targetChannelId: z
      .string()
      .meta({
        description:
          'The channel to which this branding links. If not present it defaults to the current channel.',
      })
      .exactOptional(),
    timing: InvideoTimingSchema.meta({
      description: 'The temporal position within the video where watermark will be displayed.',
    }).exactOptional(),
  })
  .meta({ description: 'LINT.IfChange Describes an invideo branding.' })

export type InvideoBranding = z.infer<typeof InvideoBrandingSchema>

export const LevelDetailsSchema = z.object({
  displayName: z
    .string()
    .meta({ description: 'The name that should be used when referring to this level.' })
    .exactOptional(),
})

export type LevelDetails = z.infer<typeof LevelDetailsSchema>

export const MonitorStreamInfoSchema = z
  .object({
    broadcastStreamDelayMs: z
      .uint32()
      .meta({
        description:
          'If you have set the enableMonitorStream property to true, then this property determines the length of the live broadcast delay.',
      })
      .exactOptional(),
    embedHtml: z
      .string()
      .meta({ description: 'HTML code that embeds a player that plays the monitor stream.' })
      .exactOptional(),
    enableMonitorStream: z
      .boolean()
      .meta({
        description:
          "This value determines whether the monitor stream is enabled for the broadcast. If the monitor stream is enabled, then YouTube will broadcast the event content on a special stream intended only for the broadcaster's consumption. The broadcaster can use the stream to review the event content and also to identify the optimal times to insert cuepoints. You need to set this value to true if you intend to have a broadcast delay for your event. *Note:* This property cannot be updated once the broadcast is in the testing or live state.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings and Info of the monitor stream' })

export type MonitorStreamInfo = z.infer<typeof MonitorStreamInfoSchema>

export const LiveBroadcastContentDetailsSchema = z
  .object({
    boundStreamId: z
      .string()
      .meta({
        description: 'This value uniquely identifies the live stream bound to the broadcast.',
      })
      .exactOptional(),
    boundStreamLastUpdateTimeMs: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time that the live stream referenced by boundStreamId was last updated.',
      })
      .exactOptional(),
    closedCaptionsType: z
      .enum([
        'closedCaptionsTypeUnspecified',
        'closedCaptionsDisabled',
        'closedCaptionsHttpPost',
        'closedCaptionsEmbedded',
      ])
      .exactOptional(),
    enableAutoStart: z
      .boolean()
      .meta({
        description:
          'This setting indicates whether auto start is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
      })
      .exactOptional(),
    enableAutoStop: z
      .boolean()
      .meta({
        description:
          'This setting indicates whether auto stop is enabled for this broadcast. The default value for this property is false. This setting can only be used by Events.',
      })
      .exactOptional(),
    enableClosedCaptions: z
      .boolean()
      .meta({
        description:
          'This setting indicates whether HTTP POST closed captioning is enabled for this broadcast. The ingestion URL of the closed captions is returned through the liveStreams API. This is mutually exclusive with using the closed_captions_type property, and is equivalent to setting closed_captions_type to CLOSED_CAPTIONS_HTTP_POST.',
        deprecated: true,
      })
      .exactOptional(),
    enableContentEncryption: z
      .boolean()
      .meta({
        description:
          'This setting indicates whether YouTube should enable content encryption for the broadcast.',
      })
      .exactOptional(),
    enableDvr: z
      .boolean()
      .meta({
        description:
          "This setting determines whether viewers can access DVR controls while watching the video. DVR controls enable the viewer to control the video playback experience by pausing, rewinding, or fast forwarding content. The default value for this property is true. *Important:* You must set the value to true and also set the enableArchive property's value to true if you want to make playback available immediately after the broadcast ends.",
      })
      .exactOptional(),
    enableEmbed: z
      .boolean()
      .meta({
        description:
          'This setting indicates whether the broadcast video can be played in an embedded player. If you choose to archive the video (using the enableArchive property), this setting will also apply to the archived video.',
      })
      .exactOptional(),
    enableLowLatency: z
      .boolean()
      .meta({
        description: 'Indicates whether this broadcast has low latency enabled.',
        deprecated: true,
      })
      .exactOptional(),
    latencyPreference: z
      .enum(['latencyPreferenceUnspecified', 'normal', 'low', 'ultraLow'])
      .meta({
        description:
          'If both this and enable_low_latency are set, they must match. LATENCY_NORMAL should match enable_low_latency=false LATENCY_LOW should match enable_low_latency=true LATENCY_ULTRA_LOW should have enable_low_latency omitted.',
      })
      .exactOptional(),
    mesh: z
      .string()
      .meta({
        description:
          'The mesh for projecting the video if projection is mesh. The mesh value must be a UTF-8 string containing the base-64 encoding of 3D mesh data that follows the Spherical Video V2 RFC specification for an mshp box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.',
      })
      .exactOptional(),
    monitorStream: MonitorStreamInfoSchema.meta({
      description:
        'The monitorStream object contains information about the monitor stream, which the broadcaster can use to review the event content before the broadcast stream is shown publicly.',
    }).exactOptional(),
    projection: z
      .enum(['projectionUnspecified', 'rectangular', '360', 'mesh'])
      .meta({
        description: 'The projection format of this broadcast. This defaults to rectangular.',
      })
      .exactOptional(),
    recordFromStart: z
      .boolean()
      .meta({
        description:
          "Automatically start recording after the event goes live. The default value for this property is true. *Important:* You must also set the enableDvr property's value to true if you want the playback to be available immediately after the broadcast ends. If you set this property's value to true but do not also set the enableDvr property to true, there may be a delay of around one day before the archived video will be available for playback.",
      })
      .exactOptional(),
    startWithSlate: z
      .boolean()
      .meta({
        description:
          "This setting indicates whether the broadcast should automatically begin with an in-stream slate when you update the broadcast's status to live. After updating the status, you then need to send a liveCuepoints.insert request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
      })
      .exactOptional(),
    stereoLayout: z
      .enum(['stereoLayoutUnspecified', 'mono', 'leftRight', 'topBottom'])
      .meta({ description: 'The 3D stereo layout of this broadcast. This defaults to mono.' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed settings of a broadcast.' })

export type LiveBroadcastContentDetails = z.infer<typeof LiveBroadcastContentDetailsSchema>

export const LiveBroadcastMonetizationDetailsSchema = z
  .object({ cuepointSchedule: CuepointScheduleSchema.exactOptional() })
  .meta({ description: 'Monetization settings of a broadcast.' })

export type LiveBroadcastMonetizationDetails = z.infer<
  typeof LiveBroadcastMonetizationDetailsSchema
>

export const LiveBroadcastSnippetSchema = z
  .object({
    actualEndTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
      })
      .exactOptional(),
    actualStartTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
      })
      .exactOptional(),
    channelId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The broadcast's description. As with the title, you can set this field by modifying the broadcast resource or by setting the description field of the corresponding video resource.",
      })
      .exactOptional(),
    isDefaultBroadcast: z
      .boolean()
      .meta({
        description: 'Indicates whether this broadcast is the default broadcast. Internal only.',
      })
      .exactOptional(),
    liveChatId: z
      .string()
      .meta({ description: 'The id of the live chat for this broadcast.' })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
      })
      .exactOptional(),
    scheduledEndTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the broadcast is scheduled to end.' })
      .exactOptional(),
    scheduledStartTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the broadcast is scheduled to start.' })
      .exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the broadcast. For each nested object in this object, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }).exactOptional(),
    title: z
      .string()
      .meta({
        description:
          "The broadcast's title. Note that the broadcast represents exactly one YouTube video. You can set this field by modifying the broadcast resource or by setting the title field of the corresponding video resource.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic broadcast information.' })

export type LiveBroadcastSnippet = z.infer<typeof LiveBroadcastSnippetSchema>

export const LiveBroadcastStatisticsSchema = z
  .object({
    concurrentViewers: z
      .string()
      .meta({
        description:
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Statistics about the live broadcast. These represent a snapshot of the values at the time of the request. Statistics are only returned for live broadcasts.',
  })

export type LiveBroadcastStatistics = z.infer<typeof LiveBroadcastStatisticsSchema>

export const LiveBroadcastStatusSchema = z
  .object({
    lifeCycleStatus: z
      .enum([
        'lifeCycleStatusUnspecified',
        'created',
        'ready',
        'testing',
        'live',
        'complete',
        'revoked',
        'testStarting',
        'liveStarting',
      ])
      .meta({
        description:
          "The broadcast's status. The status can be updated using the API's liveBroadcasts.transition method.",
      })
      .exactOptional(),
    liveBroadcastPriority: z
      .enum(['liveBroadcastPriorityUnspecified', 'low', 'normal', 'high'])
      .meta({ description: 'Priority of the live broadcast event (internal state).' })
      .exactOptional(),
    madeForKids: z
      .boolean()
      .meta({
        description:
          'Whether the broadcast is made for kids or not, decided by YouTube instead of the creator. This field is read only.',
      })
      .exactOptional(),
    privacyStatus: z
      .enum(['public', 'unlisted', 'private'])
      .meta({
        description:
          "The broadcast's privacy status. Note that the broadcast represents exactly one YouTube video, so the privacy settings are identical to those supported for videos. In addition, you can set this field by modifying the broadcast resource or by setting the privacyStatus field of the corresponding video resource.",
      })
      .exactOptional(),
    recordingStatus: z
      .enum(['liveBroadcastRecordingStatusUnspecified', 'notRecording', 'recording', 'recorded'])
      .meta({ description: "The broadcast's recording status." })
      .exactOptional(),
    selfDeclaredMadeForKids: z
      .boolean()
      .meta({
        description:
          'This field will be set to True if the creator declares the broadcast to be kids only: go/live-cw-work.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Live broadcast state.' })

export type LiveBroadcastStatus = z.infer<typeof LiveBroadcastStatusSchema>

export const LiveBroadcastSchema = z
  .object({
    contentDetails: LiveBroadcastContentDetailsSchema.meta({
      description:
        "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube assigns to uniquely identify the broadcast.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#liveBroadcast')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
      })
      .exactOptional(),
    monetizationDetails: LiveBroadcastMonetizationDetailsSchema.meta({
      description:
        "The monetizationDetails object contains information about the event's monetization details.",
    }).exactOptional(),
    snippet: LiveBroadcastSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
    }).exactOptional(),
    statistics: LiveBroadcastStatisticsSchema.meta({
      description:
        "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
    }).exactOptional(),
    status: LiveBroadcastStatusSchema.meta({
      description: "The status object contains information about the event's status.",
    }).exactOptional(),
  })
  .meta({
    description:
      'A *liveBroadcast* resource represents an event that will be streamed, via live video, on YouTube.',
  })

export type LiveBroadcast = z.infer<typeof LiveBroadcastSchema>

export const LiveBroadcastListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(LiveBroadcastSchema)
    .meta({ description: 'A list of broadcasts that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#liveBroadcastListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcastListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type LiveBroadcastListResponse = z.infer<typeof LiveBroadcastListResponseSchema>

export const LiveChatBanSnippetSchema = z.object({
  banDurationSeconds: z
    .string()
    .meta({ description: 'The duration of a ban, only filled if the ban has type TEMPORARY.' })
    .exactOptional(),
  bannedUserDetails: ChannelProfileDetailsSchema.exactOptional(),
  liveChatId: z
    .string()
    .meta({ description: 'The chat this ban is pertinent to.' })
    .exactOptional(),
  type: z
    .enum(['liveChatBanTypeUnspecified', 'permanent', 'temporary'])
    .meta({ description: 'The type of ban.' })
    .exactOptional(),
})

export type LiveChatBanSnippet = z.infer<typeof LiveChatBanSnippetSchema>

export const LiveChatBanSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube assigns to uniquely identify the ban.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#liveChatBan')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
      })
      .exactOptional(),
    snippet: LiveChatBanSnippetSchema.meta({
      description: 'The `snippet` object contains basic details about the ban.',
    }).exactOptional(),
  })
  .meta({ description: 'A `__liveChatBan__` resource represents a ban for a YouTube live chat.' })

export type LiveChatBan = z.infer<typeof LiveChatBanSchema>

export const LiveChatFanFundingEventDetailsSchema = z.object({
  amountDisplayString: z
    .string()
    .meta({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    })
    .exactOptional(),
  amountMicros: z.string().meta({ description: 'The amount of the fund.' }).exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency in which the fund was made.' })
    .exactOptional(),
  userComment: z
    .string()
    .meta({ description: 'The comment added by the user to this fan funding event.' })
    .exactOptional(),
})

export type LiveChatFanFundingEventDetails = z.infer<typeof LiveChatFanFundingEventDetailsSchema>

export const LiveChatGiftMembershipReceivedDetailsSchema = z.object({
  associatedMembershipGiftingMessageId: z
    .string()
    .meta({
      description:
        "The ID of the membership gifting message that is related to this gift membership. This ID will always refer to a message whose type is 'membershipGiftingEvent'.",
    })
    .exactOptional(),
  gifterChannelId: z
    .string()
    .meta({
      description:
        'The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.',
    })
    .exactOptional(),
  memberLevelName: z
    .string()
    .meta({
      description:
        "The name of the Level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    })
    .exactOptional(),
})

export type LiveChatGiftMembershipReceivedDetails = z.infer<
  typeof LiveChatGiftMembershipReceivedDetailsSchema
>

export const LiveChatMemberMilestoneChatDetailsSchema = z.object({
  memberLevelName: z
    .string()
    .meta({
      description:
        "The name of the Level at which the viever is a member. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    })
    .exactOptional(),
  memberMonth: z
    .uint32()
    .meta({
      description:
        'The total amount of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months as is being displayed to YouTube users.',
    })
    .exactOptional(),
  userComment: z
    .string()
    .meta({
      description:
        'The comment added by the member to this Member Milestone Chat. This field is empty for messages without a comment from the member.',
    })
    .exactOptional(),
})

export type LiveChatMemberMilestoneChatDetails = z.infer<
  typeof LiveChatMemberMilestoneChatDetailsSchema
>

export const LiveChatMembershipGiftingDetailsSchema = z.object({
  giftMembershipsCount: z
    .int32()
    .meta({ description: 'The number of gift memberships purchased by the user.' })
    .exactOptional(),
  giftMembershipsLevelName: z
    .string()
    .meta({
      description:
        "The name of the level of the gift memberships purchased by the user. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    })
    .exactOptional(),
})

export type LiveChatMembershipGiftingDetails = z.infer<
  typeof LiveChatMembershipGiftingDetailsSchema
>

export const LiveChatMessageAuthorDetailsSchema = z.object({
  channelId: z.string().meta({ description: 'The YouTube channel ID.' }).exactOptional(),
  channelUrl: z.string().meta({ description: "The channel's URL." }).exactOptional(),
  displayName: z.string().meta({ description: "The channel's display name." }).exactOptional(),
  isChatModerator: z
    .boolean()
    .meta({ description: 'Whether the author is a moderator of the live chat.' })
    .exactOptional(),
  isChatOwner: z
    .boolean()
    .meta({ description: 'Whether the author is the owner of the live chat.' })
    .exactOptional(),
  isChatSponsor: z
    .boolean()
    .meta({ description: 'Whether the author is a sponsor of the live chat.' })
    .exactOptional(),
  isVerified: z
    .boolean()
    .meta({ description: "Whether the author's identity has been verified by YouTube." })
    .exactOptional(),
  profileImageUrl: z.string().meta({ description: "The channels's avatar URL." }).exactOptional(),
})

export type LiveChatMessageAuthorDetails = z.infer<typeof LiveChatMessageAuthorDetailsSchema>

export const LiveChatMessageDeletedDetailsSchema = z.object({
  deletedMessageId: z.string().exactOptional(),
})

export type LiveChatMessageDeletedDetails = z.infer<typeof LiveChatMessageDeletedDetailsSchema>

export const LiveChatMessageRetractedDetailsSchema = z.object({
  retractedMessageId: z.string().exactOptional(),
})

export type LiveChatMessageRetractedDetails = z.infer<typeof LiveChatMessageRetractedDetailsSchema>

export const LiveChatNewSponsorDetailsSchema = z.object({
  isUpgrade: z
    .boolean()
    .meta({
      description:
        'If the viewer just had upgraded from a lower level. For viewers that were not members at the time of purchase, this field is false.',
    })
    .exactOptional(),
  memberLevelName: z
    .string()
    .meta({
      description:
        "The name of the Level that the viewer just had joined. The Level names are defined by the YouTube channel offering the Membership. In some situations this field isn't filled.",
    })
    .exactOptional(),
})

export type LiveChatNewSponsorDetails = z.infer<typeof LiveChatNewSponsorDetailsSchema>

export const LiveChatPollDetailsPollMetadataPollOptionSchema = z.object({
  optionText: z.string().exactOptional(),
  tally: z.string().exactOptional(),
})

export type LiveChatPollDetailsPollMetadataPollOption = z.infer<
  typeof LiveChatPollDetailsPollMetadataPollOptionSchema
>

export const LiveChatPollDetailsPollMetadataSchema = z.object({
  options: z
    .array(LiveChatPollDetailsPollMetadataPollOptionSchema)
    .meta({ description: 'The options will be returned in the order that is displayed in 1P' })
    .exactOptional(),
  questionText: z.string().exactOptional(),
})

export type LiveChatPollDetailsPollMetadata = z.infer<typeof LiveChatPollDetailsPollMetadataSchema>

export const LiveChatPollDetailsSchema = z.object({
  metadata: LiveChatPollDetailsPollMetadataSchema.exactOptional(),
  status: z.enum(['unknown', 'active', 'closed']).exactOptional(),
})

export type LiveChatPollDetails = z.infer<typeof LiveChatPollDetailsSchema>

export const LiveChatSuperChatDetailsSchema = z.object({
  amountDisplayString: z
    .string()
    .meta({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    })
    .exactOptional(),
  amountMicros: z
    .string()
    .meta({ description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).' })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency in which the purchase was made.' })
    .exactOptional(),
  tier: z
    .uint32()
    .meta({
      description:
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
    })
    .exactOptional(),
  userComment: z
    .string()
    .meta({ description: 'The comment added by the user to this Super Chat event.' })
    .exactOptional(),
})

export type LiveChatSuperChatDetails = z.infer<typeof LiveChatSuperChatDetailsSchema>

export const SuperStickerMetadataSchema = z.object({
  altText: z
    .string()
    .meta({
      description:
        'Internationalized alt text that describes the sticker image and any animation associated with it.',
    })
    .exactOptional(),
  altTextLanguage: z
    .string()
    .meta({ description: 'Specifies the localization language in which the alt text is returned.' })
    .exactOptional(),
  stickerId: z
    .string()
    .meta({
      description:
        'Unique identifier of the Super Sticker. This is a shorter form of the alt_text that includes pack name and a recognizable characteristic of the sticker.',
    })
    .exactOptional(),
})

export type SuperStickerMetadata = z.infer<typeof SuperStickerMetadataSchema>

export const LiveChatSuperStickerDetailsSchema = z.object({
  amountDisplayString: z
    .string()
    .meta({
      description: 'A rendered string that displays the fund amount and currency to the user.',
    })
    .exactOptional(),
  amountMicros: z
    .string()
    .meta({ description: 'The amount purchased by the user, in micros (1,750,000 micros = 1.75).' })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency in which the purchase was made.' })
    .exactOptional(),
  superStickerMetadata: SuperStickerMetadataSchema.meta({
    description: 'Information about the Super Sticker.',
  }).exactOptional(),
  tier: z
    .uint32()
    .meta({
      description:
        'The tier in which the amount belongs. Lower amounts belong to lower tiers. The lowest tier is 1.',
    })
    .exactOptional(),
})

export type LiveChatSuperStickerDetails = z.infer<typeof LiveChatSuperStickerDetailsSchema>

export const LiveChatTextMessageDetailsSchema = z.object({
  messageText: z.string().meta({ description: "The user's message." }).exactOptional(),
})

export type LiveChatTextMessageDetails = z.infer<typeof LiveChatTextMessageDetailsSchema>

export const LiveChatUserBannedMessageDetailsSchema = z.object({
  banDurationSeconds: z
    .string()
    .meta({
      description:
        'The duration of the ban. This property is only present if the banType is temporary.',
    })
    .exactOptional(),
  banType: z
    .enum(['permanent', 'temporary'])
    .meta({ description: 'The type of ban.' })
    .exactOptional(),
  bannedUserDetails: ChannelProfileDetailsSchema.meta({
    description: 'The details of the user that was banned.',
  }).exactOptional(),
})

export type LiveChatUserBannedMessageDetails = z.infer<
  typeof LiveChatUserBannedMessageDetailsSchema
>

export const LiveChatMessageSnippetSchema = z
  .object({
    authorChannelId: z
      .string()
      .meta({
        description:
          'The ID of the user that authored this message, this field is not always filled. textMessageEvent - the user that wrote the message fanFundingEvent - the user that funded the broadcast newSponsorEvent - the user that just became a sponsor memberMilestoneChatEvent - the member that sent the message membershipGiftingEvent - the user that made the purchase giftMembershipReceivedEvent - the user that received the gift membership messageDeletedEvent - the moderator that took the action messageRetractedEvent - the author that retracted their message userBannedEvent - the moderator that took the action superChatEvent - the user that made the purchase superStickerEvent - the user that made the purchase pollEvent - the user that created the poll',
      })
      .exactOptional(),
    displayMessage: z
      .string()
      .meta({
        description:
          'Contains a string that can be displayed to the user. If this field is not present the message is silent, at the moment only messages of type TOMBSTONE and CHAT_ENDED_EVENT are silent.',
      })
      .exactOptional(),
    fanFundingEventDetails: LiveChatFanFundingEventDetailsSchema.meta({
      description:
        "Details about the funding event, this is only set if the type is 'fanFundingEvent'.",
      deprecated: true,
    }).exactOptional(),
    giftMembershipReceivedDetails: LiveChatGiftMembershipReceivedDetailsSchema.meta({
      description:
        "Details about the Gift Membership Received event, this is only set if the type is 'giftMembershipReceivedEvent'.",
    }).exactOptional(),
    hasDisplayContent: z
      .boolean()
      .meta({
        description: 'Whether the message has display content that should be displayed to users.',
      })
      .exactOptional(),
    liveChatId: z.string().exactOptional(),
    memberMilestoneChatDetails: LiveChatMemberMilestoneChatDetailsSchema.meta({
      description:
        "Details about the Member Milestone Chat event, this is only set if the type is 'memberMilestoneChatEvent'.",
    }).exactOptional(),
    membershipGiftingDetails: LiveChatMembershipGiftingDetailsSchema.meta({
      description:
        "Details about the Membership Gifting event, this is only set if the type is 'membershipGiftingEvent'.",
    }).exactOptional(),
    messageDeletedDetails: LiveChatMessageDeletedDetailsSchema.exactOptional(),
    messageRetractedDetails: LiveChatMessageRetractedDetailsSchema.exactOptional(),
    newSponsorDetails: LiveChatNewSponsorDetailsSchema.meta({
      description:
        'Details about the New Member Announcement event, this is only set if the type is \'newSponsorEvent\'. Please note that "member" is the new term for "sponsor".',
    }).exactOptional(),
    pollDetails: LiveChatPollDetailsSchema.meta({
      description: "Details about the poll event, this is only set if the type is 'pollEvent'.",
    }).exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the message was orignally published.' })
      .exactOptional(),
    superChatDetails: LiveChatSuperChatDetailsSchema.meta({
      description:
        "Details about the Super Chat event, this is only set if the type is 'superChatEvent'.",
    }).exactOptional(),
    superStickerDetails: LiveChatSuperStickerDetailsSchema.meta({
      description:
        "Details about the Super Sticker event, this is only set if the type is 'superStickerEvent'.",
    }).exactOptional(),
    textMessageDetails: LiveChatTextMessageDetailsSchema.meta({
      description:
        "Details about the text message, this is only set if the type is 'textMessageEvent'.",
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of message, this will always be present, it determines the contents of the message as well as which fields will be present.',
      })
      .exactOptional(),
    userBannedDetails: LiveChatUserBannedMessageDetailsSchema.exactOptional(),
  })
  .meta({ description: 'Next ID: 34' })

export type LiveChatMessageSnippet = z.infer<typeof LiveChatMessageSnippetSchema>

export const LiveChatMessageSchema = z
  .object({
    authorDetails: LiveChatMessageAuthorDetailsSchema.meta({
      description:
        'The authorDetails object contains basic details about the user that posted this message.',
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube assigns to uniquely identify the message.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#liveChatMessage')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
      })
      .exactOptional(),
    snippet: LiveChatMessageSnippetSchema.meta({
      description: 'The snippet object contains basic details about the message.',
    }).exactOptional(),
  })
  .meta({
    description: 'A *liveChatMessage* resource represents a chat message in a YouTube Live Chat.',
  })

export type LiveChatMessage = z.infer<typeof LiveChatMessageSchema>

export const LiveChatMessageListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z.array(LiveChatMessageSchema).exactOptional(),
  kind: z
    .string()
    .default('youtube#liveChatMessageListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessageListResponse".',
    })
    .exactOptional(),
  nextPageToken: z.string().exactOptional(),
  offlineAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the underlying stream went offline.' })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  pollingIntervalMillis: z
    .uint32()
    .meta({ description: 'The amount of time the client should wait before polling again.' })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type LiveChatMessageListResponse = z.infer<typeof LiveChatMessageListResponseSchema>

export const LiveChatModeratorSnippetSchema = z.object({
  liveChatId: z
    .string()
    .meta({ description: 'The ID of the live chat this moderator can act on.' })
    .exactOptional(),
  moderatorDetails: ChannelProfileDetailsSchema.meta({
    description: 'Details about the moderator.',
  }).exactOptional(),
})

export type LiveChatModeratorSnippet = z.infer<typeof LiveChatModeratorSnippetSchema>

export const LiveChatModeratorSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube assigns to uniquely identify the moderator.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#liveChatModerator')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
      })
      .exactOptional(),
    snippet: LiveChatModeratorSnippetSchema.meta({
      description: 'The snippet object contains basic details about the moderator.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *liveChatModerator* resource represents a moderator for a YouTube live chat. A chat moderator has the ability to ban/unban users from a chat, remove message, etc.',
  })

export type LiveChatModerator = z.infer<typeof LiveChatModeratorSchema>

export const LiveChatModeratorListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(LiveChatModeratorSchema)
    .meta({ description: 'A list of moderators that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#liveChatModeratorListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModeratorListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type LiveChatModeratorListResponse = z.infer<typeof LiveChatModeratorListResponseSchema>

export const LiveStreamContentDetailsSchema = z
  .object({
    closedCaptionsIngestionUrl: z
      .string()
      .meta({ description: 'The ingestion URL where the closed captions of this stream are sent.' })
      .exactOptional(),
    isReusable: z
      .boolean()
      .meta({
        description:
          'Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. If you set this value to false, then the stream will not be reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: - A non-reusable stream can only be bound to one broadcast. - A non-reusable stream might be deleted by an automated process after the broadcast ends. - The liveStreams.list method does not list non-reusable streams if you call the method and set the mine parameter to true. The only way to use that method to retrieve the resource for a non-reusable stream is to use the id parameter to identify the stream. ',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detailed settings of a stream.' })

export type LiveStreamContentDetails = z.infer<typeof LiveStreamContentDetailsSchema>

export const LiveStreamSnippetSchema = z.object({
  channelId: z
    .string()
    .meta({
      description:
        'The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: "The stream's description. The value cannot be longer than 10000 characters.",
    })
    .exactOptional(),
  isDefaultStream: z.boolean().exactOptional(),
  publishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time that the stream was created.' })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description: "The stream's title. The value must be between 1 and 128 characters long.",
    })
    .exactOptional(),
})

export type LiveStreamSnippet = z.infer<typeof LiveStreamSnippetSchema>

export const LiveStreamConfigurationIssueSchema = z.object({
  description: z
    .string()
    .meta({ description: 'The long-form description of the issue and how to resolve it.' })
    .exactOptional(),
  reason: z.string().meta({ description: 'The short-form reason for this issue.' }).exactOptional(),
  severity: z
    .enum(['info', 'warning', 'error'])
    .meta({ description: 'How severe this issue is to the stream.' })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'The kind of error happening.' })
    .exactOptional(),
})

export type LiveStreamConfigurationIssue = z.infer<typeof LiveStreamConfigurationIssueSchema>

export const LiveStreamHealthStatusSchema = z.object({
  configurationIssues: z
    .array(LiveStreamConfigurationIssueSchema)
    .meta({ description: 'The configurations issues on this stream' })
    .exactOptional(),
  lastUpdateTimeSeconds: z
    .string()
    .meta({ description: 'The last time this status was updated (in seconds)' })
    .exactOptional(),
  status: z
    .enum(['good', 'ok', 'bad', 'noData', 'revoked'])
    .meta({ description: 'The status code of this stream' })
    .exactOptional(),
})

export type LiveStreamHealthStatus = z.infer<typeof LiveStreamHealthStatusSchema>

export const LiveStreamStatusSchema = z
  .object({
    healthStatus: LiveStreamHealthStatusSchema.meta({
      description: 'The health status of the stream.',
    }).exactOptional(),
    streamStatus: z.enum(['created', 'ready', 'active', 'inactive', 'error']).exactOptional(),
  })
  .meta({ description: 'Brief description of the live stream status.' })

export type LiveStreamStatus = z.infer<typeof LiveStreamStatusSchema>

export const LiveStreamSchema = z
  .object({
    cdn: CdnSettingsSchema.meta({
      description:
        "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
    }).exactOptional(),
    contentDetails: LiveStreamContentDetailsSchema.meta({
      description:
        'The content_details object contains information about the stream, including the closed captions ingestion URL.',
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube assigns to uniquely identify the stream.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#liveStream')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
      })
      .exactOptional(),
    snippet: LiveStreamSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the stream, including its channel, title, and description.',
    }).exactOptional(),
    status: LiveStreamStatusSchema.meta({
      description: "The status object contains information about live stream's status.",
    }).exactOptional(),
  })
  .meta({ description: 'A live stream describes a live ingestion point.' })

export type LiveStream = z.infer<typeof LiveStreamSchema>

export const LiveStreamListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(LiveStreamSchema)
    .meta({ description: 'A list of live streams that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#liveStreamListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStreamListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type LiveStreamListResponse = z.infer<typeof LiveStreamListResponseSchema>

export const MembershipsDurationSchema = z.object({
  memberSince: z
    .string()
    .meta({
      description: 'The date and time when the user became a continuous member across all levels.',
    })
    .exactOptional(),
  memberTotalDurationMonths: z
    .int32()
    .meta({
      description:
        'The cumulative time the user has been a member across all levels in complete months (the time is rounded down to the nearest integer).',
    })
    .exactOptional(),
})

export type MembershipsDuration = z.infer<typeof MembershipsDurationSchema>

export const MembershipsDurationAtLevelSchema = z.object({
  level: z.string().meta({ description: 'Pricing level ID.' }).exactOptional(),
  memberSince: z
    .string()
    .meta({
      description:
        'The date and time when the user became a continuous member for the given level.',
    })
    .exactOptional(),
  memberTotalDurationMonths: z
    .int32()
    .meta({
      description:
        'The cumulative time the user has been a member for the given level in complete months (the time is rounded down to the nearest integer).',
    })
    .exactOptional(),
})

export type MembershipsDurationAtLevel = z.infer<typeof MembershipsDurationAtLevelSchema>

export const MembershipsDetailsSchema = z.object({
  accessibleLevels: z
    .array(z.string())
    .meta({
      description:
        'Ids of all levels that the user has access to. This includes the currently active level and all other levels that are included because of a higher purchase.',
    })
    .exactOptional(),
  highestAccessibleLevel: z
    .string()
    .meta({ description: 'Id of the highest level that the user has access to at the moment.' })
    .exactOptional(),
  highestAccessibleLevelDisplayName: z
    .string()
    .meta({
      description: 'Display name for the highest level that the user has access to at the moment.',
    })
    .exactOptional(),
  membershipsDuration: MembershipsDurationSchema.meta({
    description:
      'Data about memberships duration without taking into consideration pricing levels.',
  }).exactOptional(),
  membershipsDurationAtLevels: z
    .array(MembershipsDurationAtLevelSchema)
    .meta({ description: 'Data about memberships duration on particular pricing levels.' })
    .exactOptional(),
})

export type MembershipsDetails = z.infer<typeof MembershipsDetailsSchema>

export const MemberSnippetSchema = z.object({
  creatorChannelId: z
    .string()
    .meta({ description: "The id of the channel that's offering memberships." })
    .exactOptional(),
  memberDetails: ChannelProfileDetailsSchema.meta({
    description: 'Details about the member.',
  }).exactOptional(),
  membershipsDetails: MembershipsDetailsSchema.meta({
    description: "Details about the user's membership.",
  }).exactOptional(),
})

export type MemberSnippet = z.infer<typeof MemberSnippetSchema>

export const MemberSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    kind: z
      .string()
      .default('youtube#member')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#member".',
      })
      .exactOptional(),
    snippet: MemberSnippetSchema.meta({
      description: 'The snippet object contains basic details about the member.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *member* resource represents a member for a YouTube channel. A member provides recurring monetary support to a creator and receives special benefits.',
  })

export type Member = z.infer<typeof MemberSchema>

export const MemberListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(MemberSchema)
    .meta({ description: 'A list of members that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#memberListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#memberListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type MemberListResponse = z.infer<typeof MemberListResponseSchema>

export const MembershipsLevelSnippetSchema = z.object({
  creatorChannelId: z
    .string()
    .meta({ description: "The id of the channel that's offering channel memberships." })
    .exactOptional(),
  levelDetails: LevelDetailsSchema.meta({
    description: 'Details about the pricing level.',
  }).exactOptional(),
})

export type MembershipsLevelSnippet = z.infer<typeof MembershipsLevelSnippetSchema>

export const MembershipsLevelSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID that YouTube assigns to uniquely identify the memberships level.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#membershipsLevel')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
      })
      .exactOptional(),
    snippet: MembershipsLevelSnippetSchema.meta({
      description: 'The snippet object contains basic details about the level.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *membershipsLevel* resource represents an offer made by YouTube creators for their fans. Users can become members of the channel by joining one of the available levels. They will provide recurring monetary support and receives special benefits.',
  })

export type MembershipsLevel = z.infer<typeof MembershipsLevelSchema>

export const MembershipsLevelListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(MembershipsLevelSchema)
    .meta({ description: 'A list of pricing levels offered by a creator to the fans.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#membershipsLevelListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#membershipsLevelListResponse".',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type MembershipsLevelListResponse = z.infer<typeof MembershipsLevelListResponseSchema>

export const PlaylistContentDetailsSchema = z.object({
  itemCount: z
    .uint32()
    .meta({ description: 'The number of videos in the playlist.' })
    .exactOptional(),
})

export type PlaylistContentDetails = z.infer<typeof PlaylistContentDetailsSchema>

export const PlaylistLocalizationSchema = z
  .object({
    description: z
      .string()
      .meta({ description: "The localized strings for playlist's description." })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: "The localized strings for playlist's title." })
      .exactOptional(),
  })
  .meta({ description: 'Playlist localization setting' })

export type PlaylistLocalization = z.infer<typeof PlaylistLocalizationSchema>

export const PlaylistPlayerSchema = z.object({
  embedHtml: z
    .string()
    .meta({ description: 'An <iframe> tag that embeds a player that will play the playlist.' })
    .exactOptional(),
})

export type PlaylistPlayer = z.infer<typeof PlaylistPlayerSchema>

export const PlaylistSnippetSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the channel that published the playlist.',
      })
      .exactOptional(),
    channelTitle: z
      .string()
      .meta({ description: 'The channel title of the channel that the video belongs to.' })
      .exactOptional(),
    defaultLanguage: z
      .string()
      .meta({ description: "The language of the playlist's default title and description." })
      .exactOptional(),
    description: z.string().meta({ description: "The playlist's description." }).exactOptional(),
    localized: PlaylistLocalizationSchema.meta({
      description: 'Localized title and description, read-only.',
    }).exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the playlist was created.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Keyword tags associated with the playlist.', deprecated: true })
      .exactOptional(),
    thumbnailVideoId: z
      .string()
      .meta({
        description:
          'Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.',
      })
      .exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the playlist. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }).exactOptional(),
    title: z.string().meta({ description: "The playlist's title." }).exactOptional(),
  })
  .meta({
    description: 'Basic details about a playlist, including title, description and thumbnails.',
  })

export type PlaylistSnippet = z.infer<typeof PlaylistSnippetSchema>

export const PlaylistStatusSchema = z.object({
  privacyStatus: z
    .enum(['public', 'unlisted', 'private'])
    .meta({ description: "The playlist's privacy status." })
    .exactOptional(),
})

export type PlaylistStatus = z.infer<typeof PlaylistStatusSchema>

export const PlaylistSchema = z
  .object({
    contentDetails: PlaylistContentDetailsSchema.meta({
      description: 'The contentDetails object contains information like video count.',
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the playlist.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#playlist')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
      })
      .exactOptional(),
    localizations: z
      .record(z.string(), PlaylistLocalizationSchema)
      .meta({ description: 'Localizations for different languages' })
      .exactOptional(),
    player: PlaylistPlayerSchema.meta({
      description:
        'The player object contains information that you would use to play the playlist in an embedded player.',
    }).exactOptional(),
    snippet: PlaylistSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the playlist, such as its title and description.',
    }).exactOptional(),
    status: PlaylistStatusSchema.meta({
      description: 'The status object contains status information for the playlist.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A *playlist* resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. A playlist can contain up to 200 videos, and YouTube does not limit the number of playlists that each user creates. By default, playlists are publicly visible to other users, but playlists can be public or private. YouTube also uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods.",
  })

export type Playlist = z.infer<typeof PlaylistSchema>

export const PlaylistImageSnippetSchema = z
  .object({
    height: z.int32().meta({ description: 'The image height.' }).exactOptional(),
    playlistId: z
      .string()
      .meta({ description: 'The Playlist ID of the playlist this image is associated with.' })
      .exactOptional(),
    type: z.literal('hero').meta({ description: 'The image type.' }).exactOptional(),
    width: z.int32().meta({ description: 'The image width.' }).exactOptional(),
  })
  .meta({
    description:
      "A *playlistImage* resource identifies another resource, such as a image, that is associated with a playlist. In addition, the playlistImage resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistImages.list method to retrieve image data for any of those playlists. You can also add or remove images from those lists by calling the playlistImages.insert and playlistImages.delete methods.",
  })

export type PlaylistImageSnippet = z.infer<typeof PlaylistImageSnippetSchema>

export const PlaylistImageSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Identifies this resource (playlist id and image type).' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#playlistImage')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
    })
    .exactOptional(),
  snippet: PlaylistImageSnippetSchema.exactOptional(),
})

export type PlaylistImage = z.infer<typeof PlaylistImageSchema>

export const PlaylistImageListResponseSchema = z.object({
  items: z.array(PlaylistImageSchema).exactOptional(),
  kind: z
    .string()
    .default('youtube#playlistImageListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImageListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
})

export type PlaylistImageListResponse = z.infer<typeof PlaylistImageListResponseSchema>

export const PlaylistItemContentDetailsSchema = z.object({
  endAt: z
    .string()
    .meta({
      description:
        'The time, measured in seconds from the start of the video, when the video should stop playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) By default, assume that the video.endTime is the end of the video.',
      deprecated: true,
    })
    .exactOptional(),
  note: z.string().meta({ description: 'A user-generated note for this item.' }).exactOptional(),
  startAt: z
    .string()
    .meta({
      description:
        'The time, measured in seconds from the start of the video, when the video should start playing. (The playlist owner can specify the times when the video should start and stop playing when the video is played in the context of the playlist.) The default value is 0.',
      deprecated: true,
    })
    .exactOptional(),
  videoId: z
    .string()
    .meta({
      description:
        'The ID that YouTube uses to uniquely identify a video. To retrieve the video resource, set the id query parameter to this value in your API request.',
    })
    .exactOptional(),
  videoPublishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time that the video was published to YouTube.' })
    .exactOptional(),
})

export type PlaylistItemContentDetails = z.infer<typeof PlaylistItemContentDetailsSchema>

export const PlaylistItemSnippetSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the user that added the item to the playlist.',
      })
      .exactOptional(),
    channelTitle: z
      .string()
      .meta({ description: 'Channel title for the channel that the playlist item belongs to.' })
      .exactOptional(),
    description: z.string().meta({ description: "The item's description." }).exactOptional(),
    playlistId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify thGe playlist that the playlist item is in.',
      })
      .exactOptional(),
    position: z
      .uint32()
      .meta({
        description:
          'The order in which the item appears in the playlist. The value uses a zero-based index, so the first item has a position of 0, the second item has a position of 1, and so forth.',
      })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the item was added to the playlist.' })
      .exactOptional(),
    resourceId: ResourceIdSchema.meta({
      description:
        'The id object contains information that can be used to uniquely identify the resource that is included in the playlist as the playlist item.',
    }).exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the playlist item. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }).exactOptional(),
    title: z.string().meta({ description: "The item's title." }).exactOptional(),
    videoOwnerChannelId: z
      .string()
      .meta({ description: 'Channel id for the channel this video belongs to.' })
      .exactOptional(),
    videoOwnerChannelTitle: z
      .string()
      .meta({ description: 'Channel title for the channel this video belongs to.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Basic details about a playlist, including title, description and thumbnails. Basic details of a YouTube Playlist item provided by the author. Next ID: 15',
  })

export type PlaylistItemSnippet = z.infer<typeof PlaylistItemSnippetSchema>

export const PlaylistItemStatusSchema = z
  .object({
    privacyStatus: z
      .enum(['public', 'unlisted', 'private'])
      .meta({ description: "This resource's privacy status." })
      .exactOptional(),
  })
  .meta({ description: "Information about the playlist item's privacy status." })

export type PlaylistItemStatus = z.infer<typeof PlaylistItemStatusSchema>

export const PlaylistItemSchema = z
  .object({
    contentDetails: PlaylistItemContentDetailsSchema.meta({
      description:
        'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the playlist item.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#playlistItem')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
      })
      .exactOptional(),
    snippet: PlaylistItemSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
    }).exactOptional(),
    status: PlaylistItemStatusSchema.meta({
      description:
        "The status object contains information about the playlist item's privacy status.",
    }).exactOptional(),
  })
  .meta({
    description:
      "A *playlistItem* resource identifies another resource, such as a video, that is included in a playlist. In addition, the playlistItem resource contains details about the included resource that pertain specifically to how that resource is used in that playlist. YouTube uses playlists to identify special collections of videos for a channel, such as: - uploaded videos - favorite videos - positively rated (liked) videos - watch history - watch later To be more specific, these lists are associated with a channel, which is a collection of a person, group, or company's videos, playlists, and other YouTube information. You can retrieve the playlist IDs for each of these lists from the channel resource for a given channel. You can then use the playlistItems.list method to retrieve any of those lists. You can also add or remove items from those lists by calling the playlistItems.insert and playlistItems.delete methods. For example, if a user gives a positive rating to a video, you would insert that video into the liked videos playlist for that user's channel.",
  })

export type PlaylistItem = z.infer<typeof PlaylistItemSchema>

export const PlaylistItemListResponseSchema = z.object({
  etag: z.string().exactOptional(),
  eventId: z
    .string()
    .meta({ description: 'Serialized EventId of the request which produced this response.' })
    .exactOptional(),
  items: z
    .array(PlaylistItemSchema)
    .meta({ description: 'A list of playlist items that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#playlistItemListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItemListResponse". Etag of this resource.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.' })
    .exactOptional(),
})

export type PlaylistItemListResponse = z.infer<typeof PlaylistItemListResponseSchema>

export const PlaylistListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(PlaylistSchema)
    .meta({ description: 'A list of playlists that match the request criteria' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#playlistListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type PlaylistListResponse = z.infer<typeof PlaylistListResponseSchema>

export const SearchResultSnippetSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description:
          'The value that YouTube uses to uniquely identify the channel that published the resource that the search result identifies.',
      })
      .exactOptional(),
    channelTitle: z
      .string()
      .meta({
        description:
          'The title of the channel that published the resource that the search result identifies.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the search result.' })
      .exactOptional(),
    liveBroadcastContent: z
      .enum(['none', 'upcoming', 'live', 'completed'])
      .meta({
        description:
          'It indicates if the resource (video or channel) has upcoming/active live broadcast content. Or it\'s "none" if there is not any upcoming/active live broadcasts.',
      })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The creation date and time of the resource that the search result identifies.',
      })
      .exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the search result. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }).exactOptional(),
    title: z.string().meta({ description: 'The title of the search result.' }).exactOptional(),
  })
  .meta({
    description:
      'Basic details about a search result, including title, description and thumbnails of the item referenced by the search result.',
  })

export type SearchResultSnippet = z.infer<typeof SearchResultSnippetSchema>

export const SearchResultSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: ResourceIdSchema.meta({
      description:
        'The id object contains information that can be used to uniquely identify the resource that matches the search request.',
    }).exactOptional(),
    kind: z
      .string()
      .default('youtube#searchResult')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#searchResult".',
      })
      .exactOptional(),
    snippet: SearchResultSnippetSchema.meta({
      description:
        "The snippet object contains basic details about a search result, such as its title or description. For example, if the search result is a video, then the title will be the video's title and the description will be the video's description.",
    }).exactOptional(),
  })
  .meta({
    description:
      'A search result contains information about a YouTube video, channel, or playlist that matches the search parameters specified in an API request. While a search result points to a uniquely identifiable resource, like a video, it does not have its own persistent data.',
  })

export type SearchResult = z.infer<typeof SearchResultSchema>

export const SearchListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({ description: 'Serialized EventId of the request which produced this response.' })
    .exactOptional(),
  items: z
    .array(SearchResultSchema)
    .meta({ description: 'Pagination information for token pagination.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#searchListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#searchListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  regionCode: z.string().exactOptional(),
  tokenPagination: TokenPaginationSchema.exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.' })
    .exactOptional(),
})

export type SearchListResponse = z.infer<typeof SearchListResponseSchema>

export const SubscriptionContentDetailsSchema = z
  .object({
    activityType: z
      .enum(['subscriptionActivityTypeUnspecified', 'all', 'uploads'])
      .meta({
        description: 'The type of activity this subscription is for (only uploads, everything).',
      })
      .exactOptional(),
    newItemCount: z
      .uint32()
      .meta({
        description: 'The number of new items in the subscription since its content was last read.',
      })
      .exactOptional(),
    totalItemCount: z
      .uint32()
      .meta({ description: 'The approximate number of items that the subscription points to.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the content to witch a subscription refers.' })

export type SubscriptionContentDetails = z.infer<typeof SubscriptionContentDetailsSchema>

export const SubscriptionSnippetSchema = z
  .object({
    channelId: z
      .string()
      .meta({
        description: "The ID that YouTube uses to uniquely identify the subscriber's channel.",
      })
      .exactOptional(),
    channelTitle: z
      .string()
      .meta({ description: 'Channel title for the channel that the subscription belongs to.' })
      .exactOptional(),
    description: z.string().meta({ description: "The subscription's details." }).exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time that the subscription was created.' })
      .exactOptional(),
    resourceId: ResourceIdSchema.meta({
      description:
        'The id object contains information about the channel that the user subscribed to.',
    }).exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }).exactOptional(),
    title: z.string().meta({ description: "The subscription's title." }).exactOptional(),
  })
  .meta({
    description:
      'Basic details about a subscription, including title, description and thumbnails of the subscribed item.',
  })

export type SubscriptionSnippet = z.infer<typeof SubscriptionSnippetSchema>

export const SubscriptionSubscriberSnippetSchema = z
  .object({
    channelId: z
      .string()
      .meta({ description: 'The channel ID of the subscriber.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the subscriber.' })
      .exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description: 'Thumbnails for this subscriber.',
    }).exactOptional(),
    title: z.string().meta({ description: 'The title of the subscriber.' }).exactOptional(),
  })
  .meta({
    description:
      "Basic details about a subscription's subscriber including title, description, channel ID and thumbnails.",
  })

export type SubscriptionSubscriberSnippet = z.infer<typeof SubscriptionSubscriberSnippetSchema>

export const SubscriptionSchema = z
  .object({
    contentDetails: SubscriptionContentDetailsSchema.meta({
      description: 'The contentDetails object contains basic statistics about the subscription.',
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the subscription.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#subscription')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
      })
      .exactOptional(),
    snippet: SubscriptionSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
    }).exactOptional(),
    subscriberSnippet: SubscriptionSubscriberSnippetSchema.meta({
      description: 'The subscriberSnippet object contains basic details about the subscriber.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *subscription* resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.',
  })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(SubscriptionSchema)
    .meta({ description: 'A list of subscriptions that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#subscriptionListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#subscriptionListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type SubscriptionListResponse = z.infer<typeof SubscriptionListResponseSchema>

export const SuperChatEventSnippetSchema = z.object({
  amountMicros: z
    .string()
    .meta({
      description:
        'The purchase amount, in micros of the purchase currency. e.g., 1 is represented as 1000000.',
    })
    .exactOptional(),
  channelId: z
    .string()
    .meta({ description: 'Channel id where the event occurred.' })
    .exactOptional(),
  commentText: z
    .string()
    .meta({ description: 'The text contents of the comment left by the user.' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the event occurred.' })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency in which the purchase was made. ISO 4217.' })
    .exactOptional(),
  displayString: z
    .string()
    .meta({
      description:
        'A rendered string that displays the purchase amount and currency (e.g., "$1.00"). The string is rendered for the given language.',
    })
    .exactOptional(),
  isSuperStickerEvent: z
    .boolean()
    .meta({ description: 'True if this event is a Super Sticker event.' })
    .exactOptional(),
  messageType: z
    .uint32()
    .meta({
      description:
        'The tier for the paid message, which is based on the amount of money spent to purchase the message.',
    })
    .exactOptional(),
  superStickerMetadata: SuperStickerMetadataSchema.meta({
    description:
      'If this event is a Super Sticker event, this field will contain metadata about the Super Sticker.',
  }).exactOptional(),
  supporterDetails: ChannelProfileDetailsSchema.meta({
    description: 'Details about the supporter.',
  }).exactOptional(),
})

export type SuperChatEventSnippet = z.infer<typeof SuperChatEventSnippetSchema>

export const SuperChatEventSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID that YouTube assigns to uniquely identify the Super Chat event.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#superChatEvent')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#superChatEvent"`.',
      })
      .exactOptional(),
    snippet: SuperChatEventSnippetSchema.meta({
      description: 'The `snippet` object contains basic details about the Super Chat event.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A `__superChatEvent__` resource represents a Super Chat purchase on a YouTube channel.',
  })

export type SuperChatEvent = z.infer<typeof SuperChatEventSchema>

export const SuperChatEventListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(SuperChatEventSchema)
    .meta({ description: 'A list of Super Chat purchases that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#superChatEventListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#superChatEventListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type SuperChatEventListResponse = z.infer<typeof SuperChatEventListResponseSchema>

export const TestItemTestItemSnippetSchema = z.object({})

export type TestItemTestItemSnippet = z.infer<typeof TestItemTestItemSnippetSchema>

export const TestItemSchema = z.object({
  featuredPart: z.boolean().exactOptional(),
  gaia: z.string().exactOptional(),
  id: z.string().exactOptional(),
  snippet: TestItemTestItemSnippetSchema.exactOptional(),
})

export type TestItem = z.infer<typeof TestItemSchema>

export const ThirdPartyLinkSnippetSchema = z
  .object({
    channelToStoreLink: ChannelToStoreLinkDetailsSchema.meta({
      description:
        'Information specific to a link between a channel and a store on a merchandising platform.',
    }).exactOptional(),
    type: z
      .enum(['linkUnspecified', 'channelToStoreLink'])
      .meta({ description: 'Type of the link named after the entities that are being linked.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Basic information about a third party account link, including its type and type-specific information.',
  })

export type ThirdPartyLinkSnippet = z.infer<typeof ThirdPartyLinkSnippetSchema>

export const ThirdPartyLinkStatusSchema = z
  .object({ linkStatus: z.enum(['unknown', 'failed', 'pending', 'linked']).exactOptional() })
  .meta({
    description:
      'The third-party link status object contains information about the status of the link.',
  })

export type ThirdPartyLinkStatus = z.infer<typeof ThirdPartyLinkStatusSchema>

export const ThirdPartyLinkSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource' }).exactOptional(),
    kind: z
      .string()
      .default('youtube#thirdPartyLink')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
      })
      .exactOptional(),
    linkingToken: z
      .string()
      .meta({
        description:
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
      })
      .exactOptional(),
    snippet: ThirdPartyLinkSnippetSchema.meta({
      description: 'The snippet object contains basic details about the third- party account link.',
    }).exactOptional(),
    status: ThirdPartyLinkStatusSchema.meta({
      description: 'The status object contains information about the status of the link.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *third party account link* resource represents a link between a YouTube account or a channel and an account on a third-party service.',
  })

export type ThirdPartyLink = z.infer<typeof ThirdPartyLinkSchema>

export const ThirdPartyLinkListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  items: z.array(ThirdPartyLinkSchema).exactOptional(),
  kind: z
    .string()
    .default('youtube#thirdPartyLinkListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLinkListResponse".',
    })
    .exactOptional(),
})

export type ThirdPartyLinkListResponse = z.infer<typeof ThirdPartyLinkListResponseSchema>

export const ThumbnailSetResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(ThumbnailDetailsSchema)
    .meta({ description: 'A list of thumbnails.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#thumbnailSetResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#thumbnailSetResponse".',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type ThumbnailSetResponse = z.infer<typeof ThumbnailSetResponseSchema>

export const VideoAgeGatingSchema = z.object({
  alcoholContent: z
    .boolean()
    .meta({
      description:
        'Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.',
    })
    .exactOptional(),
  restricted: z
    .boolean()
    .meta({
      description:
        "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
    })
    .exactOptional(),
  videoGameRating: z
    .enum(['anyone', 'm15Plus', 'm16Plus', 'm17Plus'])
    .meta({ description: 'Video game rating, if any.' })
    .exactOptional(),
})

export type VideoAgeGating = z.infer<typeof VideoAgeGatingSchema>

export const VideoContentDetailsRegionRestrictionSchema = z
  .object({
    allowed: z
      .array(z.string())
      .meta({
        description:
          'A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.',
      })
      .exactOptional(),
    blocked: z
      .array(z.string())
      .meta({
        description:
          'A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DEPRECATED Region restriction of the video.' })

export type VideoContentDetailsRegionRestriction = z.infer<
  typeof VideoContentDetailsRegionRestrictionSchema
>

export const VideoContentDetailsSchema = z
  .object({
    caption: z
      .enum(['true', 'false'])
      .meta({
        description: 'The value of captions indicates whether the video has captions or not.',
      })
      .exactOptional(),
    contentRating: ContentRatingSchema.meta({
      description: 'Specifies the ratings that the video received under various rating schemes.',
    }).exactOptional(),
    countryRestriction: AccessPolicySchema.meta({
      description:
        'The countryRestriction object contains information about the countries where a video is (or is not) viewable.',
    }).exactOptional(),
    definition: z
      .enum(['sd', 'hd'])
      .meta({
        description:
          'The value of definition indicates whether the video is available in high definition or only in standard definition.',
      })
      .exactOptional(),
    dimension: z
      .string()
      .meta({
        description:
          'The value of dimension indicates whether the video is available in 3D or in 2D.',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'The length of the video. The tag value is an ISO 8601 duration in the format PT#M#S, in which the letters PT indicate that the value specifies a period of time, and the letters M and S refer to length in minutes and seconds, respectively. The # characters preceding the M and S letters are both integers that specify the number of minutes (or seconds) of the video. For example, a value of PT15M51S indicates that the video is 15 minutes and 51 seconds long.',
      })
      .exactOptional(),
    hasCustomThumbnail: z
      .boolean()
      .meta({
        description:
          'Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.',
      })
      .exactOptional(),
    licensedContent: z
      .boolean()
      .meta({
        description:
          'The value of is_license_content indicates whether the video is licensed content.',
      })
      .exactOptional(),
    projection: z
      .enum(['rectangular', '360'])
      .meta({ description: 'Specifies the projection format of the video.' })
      .exactOptional(),
    regionRestriction: VideoContentDetailsRegionRestrictionSchema.meta({
      description:
        'The regionRestriction object contains information about the countries where a video is (or is not) viewable. The object will contain either the contentDetails.regionRestriction.allowed property or the contentDetails.regionRestriction.blocked property.',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({ description: 'Details about the content of a YouTube Video.' })

export type VideoContentDetails = z.infer<typeof VideoContentDetailsSchema>

export const VideoFileDetailsAudioStreamSchema = z
  .object({
    bitrateBps: z
      .string()
      .meta({ description: "The audio stream's bitrate, in bits per second." })
      .exactOptional(),
    channelCount: z
      .uint32()
      .meta({ description: 'The number of audio channels that the stream contains.' })
      .exactOptional(),
    codec: z
      .string()
      .meta({ description: 'The audio codec that the stream uses.' })
      .exactOptional(),
    vendor: z
      .string()
      .meta({
        description:
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about an audio stream.' })

export type VideoFileDetailsAudioStream = z.infer<typeof VideoFileDetailsAudioStreamSchema>

export const VideoFileDetailsVideoStreamSchema = z
  .object({
    aspectRatio: z
      .number()
      .meta({
        description:
          "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
      })
      .exactOptional(),
    bitrateBps: z
      .string()
      .meta({ description: "The video stream's bitrate, in bits per second." })
      .exactOptional(),
    codec: z
      .string()
      .meta({ description: 'The video codec that the stream uses.' })
      .exactOptional(),
    frameRateFps: z
      .number()
      .meta({ description: "The video stream's frame rate, in frames per second." })
      .exactOptional(),
    heightPixels: z
      .uint32()
      .meta({ description: "The encoded video content's height in pixels." })
      .exactOptional(),
    rotation: z
      .enum(['none', 'clockwise', 'upsideDown', 'counterClockwise', 'other'])
      .meta({
        description:
          'The amount that YouTube needs to rotate the original source content to properly display the video.',
      })
      .exactOptional(),
    vendor: z
      .string()
      .meta({
        description:
          'A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.',
      })
      .exactOptional(),
    widthPixels: z
      .uint32()
      .meta({
        description:
          "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as width_pixels / height_pixels.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a video stream.' })

export type VideoFileDetailsVideoStream = z.infer<typeof VideoFileDetailsVideoStreamSchema>

export const VideoFileDetailsSchema = z
  .object({
    audioStreams: z
      .array(VideoFileDetailsAudioStreamSchema)
      .meta({
        description:
          'A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.',
      })
      .exactOptional(),
    bitrateBps: z
      .string()
      .meta({
        description:
          "The uploaded video file's combined (video and audio) bitrate in bits per second.",
      })
      .exactOptional(),
    container: z
      .string()
      .meta({ description: "The uploaded video file's container format." })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'The date and time when the uploaded video file was created. The value is specified in ISO 8601 format. Currently, the following ISO 8601 formats are supported: - Date only: YYYY-MM-DD - Naive time: YYYY-MM-DDTHH:MM:SS - Time with timezone: YYYY-MM-DDTHH:MM:SS+HH:MM ',
      })
      .exactOptional(),
    durationMs: z
      .string()
      .meta({ description: 'The length of the uploaded video in milliseconds.' })
      .exactOptional(),
    fileName: z
      .string()
      .meta({
        description:
          "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
      })
      .exactOptional(),
    fileSize: z
      .string()
      .meta({
        description:
          "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
      })
      .exactOptional(),
    fileType: z
      .enum(['video', 'audio', 'image', 'archive', 'document', 'project', 'other'])
      .meta({
        description:
          "The uploaded file's type as detected by YouTube's video processing engine. Currently, YouTube only processes video files, but this field is present whether a video file or another type of file was uploaded.",
      })
      .exactOptional(),
    videoStreams: z
      .array(VideoFileDetailsVideoStreamSchema)
      .meta({
        description:
          'A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes original video file properties, including technical details about audio and video streams, but also metadata information like content length, digitization time, or geotagging information.',
  })

export type VideoFileDetails = z.infer<typeof VideoFileDetailsSchema>

export const VideoLiveStreamingDetailsSchema = z
  .object({
    activeLiveChatId: z
      .string()
      .meta({
        description:
          'The ID of the currently active live chat attached to this video. This field is filled only if the video is a currently live broadcast that has live chat. Once the broadcast transitions to complete this field will be removed and the live chat closed down. For persistent broadcasts that live chat id will no longer be tied to this video but rather to the new video being displayed at the persistent page.',
      })
      .exactOptional(),
    actualEndTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time that the broadcast actually ended. This value will not be available until the broadcast is over.',
      })
      .exactOptional(),
    actualStartTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time that the broadcast actually started. This value will not be available until the broadcast begins.',
      })
      .exactOptional(),
    concurrentViewers: z
      .string()
      .meta({
        description:
          'The number of viewers currently watching the broadcast. The property and its value will be present if the broadcast has current viewers and the broadcast owner has not hidden the viewcount for the video. Note that YouTube stops tracking the number of concurrent viewers for a broadcast when the broadcast ends. So, this property would not identify the number of viewers watching an archived video of a live broadcast that already ended.',
      })
      .exactOptional(),
    scheduledEndTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to contiue indefinitely.',
      })
      .exactOptional(),
    scheduledStartTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time that the broadcast is scheduled to begin.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the live streaming metadata.' })

export type VideoLiveStreamingDetails = z.infer<typeof VideoLiveStreamingDetailsSchema>

export const VideoLocalizationSchema = z
  .object({
    description: z
      .string()
      .meta({ description: "Localized version of the video's description." })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: "Localized version of the video's title." })
      .exactOptional(),
  })
  .meta({ description: 'Localized versions of certain video properties (e.g. title).' })

export type VideoLocalization = z.infer<typeof VideoLocalizationSchema>

export const VideoMonetizationDetailsSchema = z
  .object({
    access: AccessPolicySchema.meta({
      description: 'The value of access indicates whether the video can be monetized or not.',
    }).exactOptional(),
  })
  .meta({ description: 'Details about monetization of a YouTube Video.' })

export type VideoMonetizationDetails = z.infer<typeof VideoMonetizationDetailsSchema>

export const VideoPlayerSchema = z
  .object({
    embedHeight: z.string().exactOptional(),
    embedHtml: z
      .string()
      .meta({ description: 'An <iframe> tag that embeds a player that will play the video.' })
      .exactOptional(),
    embedWidth: z.string().meta({ description: 'The embed width' }).exactOptional(),
  })
  .meta({ description: 'Player to be used for a video playback.' })

export type VideoPlayer = z.infer<typeof VideoPlayerSchema>

export const VideoProcessingDetailsProcessingProgressSchema = z
  .object({
    partsProcessed: z
      .string()
      .meta({
        description:
          'The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating: 100 * parts_processed / parts_total Note that since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, it is possible that the calculated progress could periodically decrease while YouTube processes a video.',
      })
      .exactOptional(),
    partsTotal: z
      .string()
      .meta({
        description:
          'An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.',
      })
      .exactOptional(),
    timeLeftMs: z
      .string()
      .meta({
        description:
          'An estimate of the amount of time, in millseconds, that YouTube needs to finish processing the video.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video processing progress and completion time estimate.' })

export type VideoProcessingDetailsProcessingProgress = z.infer<
  typeof VideoProcessingDetailsProcessingProgressSchema
>

export const VideoProcessingDetailsSchema = z
  .object({
    editorSuggestionsAvailability: z
      .string()
      .meta({
        description:
          'This value indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.',
      })
      .exactOptional(),
    fileDetailsAvailability: z
      .string()
      .meta({
        description:
          "This value indicates whether file details are available for the uploaded video. You can retrieve a video's file details by requesting the fileDetails part in your videos.list() request.",
      })
      .exactOptional(),
    processingFailureReason: z
      .enum(['uploadFailed', 'transcodeFailed', 'streamingFailed', 'other'])
      .meta({
        description:
          "The reason that YouTube failed to process the video. This property will only have a value if the processingStatus property's value is failed.",
      })
      .exactOptional(),
    processingIssuesAvailability: z
      .string()
      .meta({
        description:
          "This value indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the the video, warnings that explain video processing problems, or errors that cause video processing problems. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
      })
      .exactOptional(),
    processingProgress: VideoProcessingDetailsProcessingProgressSchema.meta({
      description:
        "The processingProgress object contains information about the progress YouTube has made in processing the video. The values are really only relevant if the video's processing status is processing.",
    }).exactOptional(),
    processingStatus: z
      .enum(['processing', 'succeeded', 'failed', 'terminated'])
      .meta({
        description:
          "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
      })
      .exactOptional(),
    tagSuggestionsAvailability: z
      .string()
      .meta({
        description:
          "This value indicates whether keyword (tag) suggestions are available for the video. Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the suggestions part in your videos.list() request.",
      })
      .exactOptional(),
    thumbnailsAvailability: z
      .string()
      .meta({
        description:
          'This value indicates whether thumbnail images have been generated for the video.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes processing status and progress and availability of some other Video resource parts.',
  })

export type VideoProcessingDetails = z.infer<typeof VideoProcessingDetailsSchema>

export const VideoProjectDetailsSchema = z
  .object({})
  .meta({
    description:
      'DEPRECATED. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
  })

export type VideoProjectDetails = z.infer<typeof VideoProjectDetailsSchema>

export const VideoRecordingDetailsSchema = z
  .object({
    location: GeoPointSchema.meta({
      description: 'The geolocation information associated with the video.',
    }).exactOptional(),
    locationDescription: z
      .string()
      .meta({ description: 'The text description of the location where the video was recorded.' })
      .exactOptional(),
    recordingDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the video was recorded.' })
      .exactOptional(),
  })
  .meta({ description: 'Recording information associated with the video.' })

export type VideoRecordingDetails = z.infer<typeof VideoRecordingDetailsSchema>

export const VideoSnippetSchema = z
  .object({
    categoryId: z
      .string()
      .meta({ description: 'The YouTube video category associated with the video.' })
      .exactOptional(),
    channelId: z
      .string()
      .meta({
        description:
          'The ID that YouTube uses to uniquely identify the channel that the video was uploaded to.',
      })
      .exactOptional(),
    channelTitle: z
      .string()
      .meta({ description: 'Channel title for the channel that the video belongs to.' })
      .exactOptional(),
    defaultAudioLanguage: z
      .string()
      .meta({
        description:
          "The default_audio_language property specifies the language spoken in the video's default audio track.",
      })
      .exactOptional(),
    defaultLanguage: z
      .string()
      .meta({ description: "The language of the videos's default snippet." })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The video's description. @mutable youtube.videos.insert youtube.videos.update",
      })
      .exactOptional(),
    liveBroadcastContent: z
      .enum(['none', 'upcoming', 'live', 'completed'])
      .meta({
        description:
          'Indicates if the video is an upcoming/active live broadcast. Or it\'s "none" if the video is not an upcoming/active live broadcast.',
      })
      .exactOptional(),
    localized: VideoLocalizationSchema.meta({
      description:
        'Localized snippet selected with the hl parameter. If no such localization exists, this field is populated with the default snippet. (Read-only)',
    }).exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the video was uploaded.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'A list of keyword tags associated with the video. Tags may contain spaces.',
      })
      .exactOptional(),
    thumbnails: ThumbnailDetailsSchema.meta({
      description:
        'A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.',
    }).exactOptional(),
    title: z
      .string()
      .meta({
        description: "The video's title. @mutable youtube.videos.insert youtube.videos.update",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Basic details about a video, including title, description, uploader, thumbnails and category.',
  })

export type VideoSnippet = z.infer<typeof VideoSnippetSchema>

export const VideoStatisticsSchema = z
  .object({
    commentCount: z
      .string()
      .meta({ description: 'The number of comments for the video.' })
      .exactOptional(),
    dislikeCount: z
      .string()
      .meta({
        description:
          'The number of users who have indicated that they disliked the video by giving it a negative rating.',
      })
      .exactOptional(),
    favoriteCount: z
      .string()
      .meta({
        description: 'The number of users who currently have the video marked as a favorite video.',
        deprecated: true,
      })
      .exactOptional(),
    likeCount: z
      .string()
      .meta({
        description:
          'The number of users who have indicated that they liked the video by giving it a positive rating.',
      })
      .exactOptional(),
    viewCount: z
      .string()
      .meta({ description: 'The number of times the video has been viewed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Statistics about the video, such as the number of times the video was viewed or liked.',
  })

export type VideoStatistics = z.infer<typeof VideoStatisticsSchema>

export const VideoStatusSchema = z
  .object({
    embeddable: z
      .boolean()
      .meta({
        description:
          'This value indicates if the video can be embedded on another website. @mutable youtube.videos.insert youtube.videos.update',
      })
      .exactOptional(),
    failureReason: z
      .enum(['conversion', 'invalidFile', 'emptyFile', 'tooSmall', 'codec', 'uploadAborted'])
      .meta({
        description:
          'This value explains why a video failed to upload. This property is only present if the uploadStatus property indicates that the upload failed.',
      })
      .exactOptional(),
    license: z
      .enum(['youtube', 'creativeCommon'])
      .meta({
        description: "The video's license. @mutable youtube.videos.insert youtube.videos.update",
      })
      .exactOptional(),
    madeForKids: z.boolean().exactOptional(),
    privacyStatus: z
      .enum(['public', 'unlisted', 'private'])
      .meta({ description: "The video's privacy status." })
      .exactOptional(),
    publicStatsViewable: z
      .boolean()
      .meta({
        description:
          'This value indicates if the extended video statistics on the watch page can be viewed by everyone. Note that the view count, likes, etc will still be visible if this is disabled. @mutable youtube.videos.insert youtube.videos.update',
      })
      .exactOptional(),
    publishAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..',
      })
      .exactOptional(),
    rejectionReason: z
      .enum([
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
      ])
      .meta({
        description:
          'This value explains why YouTube rejected an uploaded video. This property is only present if the uploadStatus property indicates that the upload was rejected.',
      })
      .exactOptional(),
    selfDeclaredMadeForKids: z.boolean().exactOptional(),
    uploadStatus: z
      .enum(['uploaded', 'processed', 'failed', 'rejected', 'deleted'])
      .meta({ description: 'The status of the uploaded video.' })
      .exactOptional(),
  })
  .meta({
    description: 'Basic details about a video category, such as its localized title. Next Id: 18',
  })

export type VideoStatus = z.infer<typeof VideoStatusSchema>

export const VideoSuggestionsTagSuggestionSchema = z
  .object({
    categoryRestricts: z
      .array(z.string())
      .meta({
        description:
          'A set of video categories for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.',
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({ description: 'The keyword tag suggested for the video.' })
      .exactOptional(),
  })
  .meta({ description: "A single tag suggestion with it's relevance information." })

export type VideoSuggestionsTagSuggestion = z.infer<typeof VideoSuggestionsTagSuggestionSchema>

export const VideoSuggestionsSchema = z
  .object({
    editorSuggestions: z
      .array(z.enum(['videoAutoLevels', 'videoStabilize', 'videoCrop', 'audioQuietAudioSwap']))
      .meta({
        description:
          'A list of video editing operations that might improve the video quality or playback experience of the uploaded video.',
      })
      .exactOptional(),
    processingErrors: z
      .array(
        z.enum([
          'audioFile',
          'imageFile',
          'projectFile',
          'notAVideoFile',
          'docFile',
          'archiveFile',
          'unsupportedSpatialAudioLayout',
        ]),
      )
      .meta({
        description:
          "A list of errors that will prevent YouTube from successfully processing the uploaded video video. These errors indicate that, regardless of the video's current processing status, eventually, that status will almost certainly be failed.",
      })
      .exactOptional(),
    processingHints: z
      .array(
        z.enum([
          'nonStreamableMov',
          'sendBestQualityVideo',
          'sphericalVideo',
          'spatialAudio',
          'vrVideo',
          'hdrVideo',
        ]),
      )
      .meta({
        description:
          "A list of suggestions that may improve YouTube's ability to process the video.",
      })
      .exactOptional(),
    processingWarnings: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'A list of reasons why YouTube may have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube actually processes the uploaded video file. In addition, they identify issues that are unlikely to cause the video processing to fail but that might cause problems such as sync issues, video artifacts, or a missing audio track.',
      })
      .exactOptional(),
    tagSuggestions: z
      .array(VideoSuggestionsTagSuggestionSchema)
      .meta({
        description:
          "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies suggestions on how to improve video content, including encoding hints, tag suggestions, and editor suggestions.',
  })

export type VideoSuggestions = z.infer<typeof VideoSuggestionsSchema>

export const VideoTopicDetailsSchema = z
  .object({
    relevantTopicIds: z
      .array(z.string())
      .meta({
        description:
          'Similar to topic_id, except that these topics are merely relevant to the video. These are topics that may be mentioned in, or appear in the video. You can retrieve information about each topic using Freebase Topic API.',
      })
      .exactOptional(),
    topicCategories: z
      .array(z.string())
      .meta({
        description:
          "A list of Wikipedia URLs that provide a high-level description of the video's content.",
      })
      .exactOptional(),
    topicIds: z
      .array(z.string())
      .meta({
        description:
          'A list of Freebase topic IDs that are centrally associated with the video. These are topics that are centrally featured in the video, and it can be said that the video is mainly about each of these. You can retrieve information about each topic using the < a href="http://wiki.freebase.com/wiki/Topic_API">Freebase Topic API.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Freebase topic information related to the video.' })

export type VideoTopicDetails = z.infer<typeof VideoTopicDetailsSchema>

export const VideoSchema = z
  .object({
    ageGating: VideoAgeGatingSchema.meta({
      description:
        'Age restriction details related to a video. This data can only be retrieved by the video owner.',
    }).exactOptional(),
    contentDetails: VideoContentDetailsSchema.meta({
      description:
        'The contentDetails object contains information about the video content, including the length of the video and its aspect ratio.',
    }).exactOptional(),
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    fileDetails: VideoFileDetailsSchema.meta({
      description:
        "The fileDetails object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner.",
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the video.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#video')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
      })
      .exactOptional(),
    liveStreamingDetails: VideoLiveStreamingDetailsSchema.meta({
      description:
        'The liveStreamingDetails object contains metadata about a live video broadcast. The object will only be present in a video resource if the video is an upcoming, live, or completed live broadcast.',
    }).exactOptional(),
    localizations: z
      .record(z.string(), VideoLocalizationSchema)
      .meta({
        description:
          'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
      })
      .exactOptional(),
    monetizationDetails: VideoMonetizationDetailsSchema.meta({
      description:
        'The monetizationDetails object encapsulates information about the monetization status of the video.',
    }).exactOptional(),
    player: VideoPlayerSchema.meta({
      description:
        'The player object contains information that you would use to play the video in an embedded player.',
    }).exactOptional(),
    processingDetails: VideoProcessingDetailsSchema.meta({
      description:
        "The processingDetails object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the current processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The processingProgress object is designed to be polled so that the video uploaded can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
    }).exactOptional(),
    projectDetails: VideoProjectDetailsSchema.meta({
      description:
        'The projectDetails object contains information about the project specific video metadata. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
      deprecated: true,
    }).exactOptional(),
    recordingDetails: VideoRecordingDetailsSchema.meta({
      description:
        'The recordingDetails object encapsulates information about the location, date and address where the video was recorded.',
    }).exactOptional(),
    snippet: VideoSnippetSchema.meta({
      description:
        'The snippet object contains basic details about the video, such as its title, description, and category.',
    }).exactOptional(),
    statistics: VideoStatisticsSchema.meta({
      description: 'The statistics object contains statistics about the video.',
    }).exactOptional(),
    status: VideoStatusSchema.meta({
      description:
        "The status object contains information about the video's uploading, processing, and privacy statuses.",
    }).exactOptional(),
    suggestions: VideoSuggestionsSchema.meta({
      description:
        'The suggestions object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner.',
    }).exactOptional(),
    topicDetails: VideoTopicDetailsSchema.meta({
      description:
        'The topicDetails object encapsulates information about Freebase topics associated with the video.',
    }).exactOptional(),
  })
  .meta({ description: 'A *video* resource represents a YouTube video.' })

export type Video = z.infer<typeof VideoSchema>

export const VideoAbuseReportSchema = z.object({
  comments: z
    .string()
    .meta({ description: 'Additional comments regarding the abuse report.' })
    .exactOptional(),
  language: z
    .string()
    .meta({ description: 'The language that the content was viewed in.' })
    .exactOptional(),
  reasonId: z
    .string()
    .meta({
      description:
        'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
    })
    .exactOptional(),
  secondaryReasonId: z
    .string()
    .meta({
      description:
        'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
    })
    .exactOptional(),
  videoId: z
    .string()
    .meta({ description: 'The ID that YouTube uses to uniquely identify the video.' })
    .exactOptional(),
})

export type VideoAbuseReport = z.infer<typeof VideoAbuseReportSchema>

export const VideoAbuseReportSecondaryReasonSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The ID of this abuse report secondary reason.' })
    .exactOptional(),
  label: z
    .string()
    .meta({ description: 'The localized label for this abuse report secondary reason.' })
    .exactOptional(),
})

export type VideoAbuseReportSecondaryReason = z.infer<typeof VideoAbuseReportSecondaryReasonSchema>

export const VideoAbuseReportReasonSnippetSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'The localized label belonging to this abuse report reason.' })
      .exactOptional(),
    secondaryReasons: z
      .array(VideoAbuseReportSecondaryReasonSchema)
      .meta({
        description:
          'The secondary reasons associated with this reason, if any are available. (There might be 0 or more.)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic details about a video category, such as its localized title.' })

export type VideoAbuseReportReasonSnippet = z.infer<typeof VideoAbuseReportReasonSnippetSchema>

export const VideoAbuseReportReasonSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of this abuse report reason.' }).exactOptional(),
    kind: z
      .string()
      .default('youtube#videoAbuseReportReason')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReason"`.',
      })
      .exactOptional(),
    snippet: VideoAbuseReportReasonSnippetSchema.meta({
      description: 'The `snippet` object contains basic details about the abuse report reason.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A `__videoAbuseReportReason__` resource identifies a reason that a video could be reported as abusive. Video abuse report reasons are used with `video.ReportAbuse`.',
  })

export type VideoAbuseReportReason = z.infer<typeof VideoAbuseReportReasonSchema>

export const VideoAbuseReportReasonListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(VideoAbuseReportReasonSchema)
    .meta({ description: 'A list of valid abuse reasons that are used with `video.ReportAbuse`.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#videoAbuseReportReasonListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#videoAbuseReportReasonListResponse"`.',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The `visitorId` identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type VideoAbuseReportReasonListResponse = z.infer<
  typeof VideoAbuseReportReasonListResponseSchema
>

export const VideoCategorySnippetSchema = z
  .object({
    assignable: z.boolean().exactOptional(),
    channelId: z
      .string()
      .default('UCBR8-60-B28hp2BmDPdntcQ')
      .meta({ description: 'The YouTube channel that created the video category.' })
      .exactOptional(),
    title: z.string().meta({ description: "The video category's title." }).exactOptional(),
  })
  .meta({ description: 'Basic details about a video category, such as its localized title.' })

export type VideoCategorySnippet = z.infer<typeof VideoCategorySnippetSchema>

export const VideoCategorySchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the video category.' })
      .exactOptional(),
    kind: z
      .string()
      .default('youtube#videoCategory')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategory".',
      })
      .exactOptional(),
    snippet: VideoCategorySnippetSchema.meta({
      description:
        'The snippet object contains basic details about the video category, including its title.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A *videoCategory* resource identifies a category that has been or could be associated with uploaded videos.',
  })

export type VideoCategory = z.infer<typeof VideoCategorySchema>

export const VideoCategoryListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(VideoCategorySchema)
    .meta({
      description:
        'A list of video categories that can be associated with YouTube videos. In this map, the video category ID is the map key, and its value is the corresponding videoCategory resource.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#videoCategoryListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#videoCategoryListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type VideoCategoryListResponse = z.infer<typeof VideoCategoryListResponseSchema>

export const VideoRatingSchema = z
  .object({
    rating: z
      .enum(['none', 'like', 'dislike'])
      .meta({ description: 'Rating of a video.' })
      .exactOptional(),
    videoId: z
      .string()
      .meta({ description: 'The ID that YouTube uses to uniquely identify the video.' })
      .exactOptional(),
  })
  .meta({ description: 'Basic details about rating of a video.' })

export type VideoRating = z.infer<typeof VideoRatingSchema>

export const VideoGetRatingResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z
    .array(VideoRatingSchema)
    .meta({ description: 'A list of ratings that match the request criteria.' })
    .exactOptional(),
  kind: z
    .string()
    .default('youtube#videoGetRatingResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#videoGetRatingResponse".',
    })
    .exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type VideoGetRatingResponse = z.infer<typeof VideoGetRatingResponseSchema>

export const VideoListResponseSchema = z.object({
  etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
  eventId: z
    .string()
    .meta({
      description: 'Serialized EventId of the request which produced this response.',
      deprecated: true,
    })
    .exactOptional(),
  items: z.array(VideoSchema).exactOptional(),
  kind: z
    .string()
    .default('youtube#videoListResponse')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "youtube#videoListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the next page in the result set.',
    })
    .exactOptional(),
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  prevPageToken: z
    .string()
    .meta({
      description:
        'The token that can be used as the value of the pageToken parameter to retrieve the previous page in the result set.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({ deprecated: true }).exactOptional(),
  visitorId: z
    .string()
    .meta({ description: 'The visitorId identifies the visitor.', deprecated: true })
    .exactOptional(),
})

export type VideoListResponse = z.infer<typeof VideoListResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: AbuseReportSchema,
  response: AbuseReportSchema,
})

export const getYoutubeV3ActivitiesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    channelId: z.string().exactOptional(),
    home: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    mine: z.stringbool().exactOptional(),
    pageToken: z.string().exactOptional(),
    publishedAfter: z.string().exactOptional(),
    publishedBefore: z.string().exactOptional(),
    regionCode: z.string().exactOptional(),
  }),
  response: ActivityListResponseSchema,
})

export const getYoutubeV3CaptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    videoId: z.string(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    onBehalfOf: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  response: CaptionListResponseSchema,
})

export const putYoutubeV3CaptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOf: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    sync: z.stringbool().exactOptional(),
  }),
  response: CaptionSchema,
})

export const postYoutubeV3CaptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOf: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    sync: z.stringbool().exactOptional(),
  }),
  response: CaptionSchema,
})

export const deleteYoutubeV3CaptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    onBehalfOf: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})

export const getYoutubeV3CaptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOf: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    tfmt: z.string().exactOptional(),
    tlang: z.string().exactOptional(),
  }),
})

export const postYoutubeV3ChannelBannersInsertHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    channelId: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  response: ChannelBannerResourceSchema,
})

export const getYoutubeV3ChannelSectionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    channelId: z.string().exactOptional(),
    hl: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    mine: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  response: ChannelSectionListResponseSchema,
})

export const putYoutubeV3ChannelSectionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: ChannelSectionSchema,
  response: ChannelSectionSchema,
})

export const postYoutubeV3ChannelSectionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  json: ChannelSectionSchema,
  response: ChannelSectionSchema,
})

export const deleteYoutubeV3ChannelSectionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})

export const getYoutubeV3ChannelsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    categoryId: z.string().exactOptional(),
    forHandle: z.string().exactOptional(),
    forUsername: z.string().exactOptional(),
    hl: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    managedByMe: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    mine: z.stringbool().exactOptional(),
    mySubscribers: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ChannelListResponseSchema,
})

export const putYoutubeV3ChannelsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getYoutubeV3CommentThreadsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    allThreadsRelatedToChannelId: z.string().exactOptional(),
    channelId: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    moderationStatus: z
      .enum(['published', 'heldForReview', 'likelySpam', 'rejected'])
      .exactOptional(),
    order: z.enum(['orderUnspecified', 'time', 'relevance']).exactOptional(),
    pageToken: z.string().exactOptional(),
    searchTerms: z.string().exactOptional(),
    textFormat: z.enum(['textFormatUnspecified', 'html', 'plainText']).exactOptional(),
    videoId: z.string().exactOptional(),
  }),
  response: CommentThreadListResponseSchema,
})

export const putYoutubeV3CommentThreadsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: CommentThreadSchema,
  response: CommentThreadSchema,
})

export const postYoutubeV3CommentThreadsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: CommentThreadSchema,
  response: CommentThreadSchema,
})

export const getYoutubeV3CommentsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    parentId: z.string().exactOptional(),
    textFormat: z.enum(['textFormatUnspecified', 'html', 'plainText']).exactOptional(),
  }),
  response: CommentListResponseSchema,
})

export const putYoutubeV3CommentsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: CommentSchema,
  response: CommentSchema,
})

export const postYoutubeV3CommentsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: CommentSchema,
  response: CommentSchema,
})

export const deleteYoutubeV3CommentsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
})

export const postYoutubeV3CommentsMarkAsSpamHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const postYoutubeV3CommentsSetModerationStatusHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    moderationStatus: z.enum(['published', 'heldForReview', 'likelySpam', 'rejected']),
    banAuthor: z.stringbool().exactOptional(),
  }),
})

export const getYoutubeV3I18nLanguagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    hl: z.string().exactOptional(),
  }),
  response: I18nLanguageListResponseSchema,
})

export const getYoutubeV3I18nRegionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    hl: z.string().exactOptional(),
  }),
  response: I18nRegionListResponseSchema,
})

export const getYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    broadcastStatus: z
      .enum(['broadcastStatusFilterUnspecified', 'all', 'active', 'upcoming', 'completed'])
      .exactOptional(),
    broadcastType: z
      .enum(['broadcastTypeFilterUnspecified', 'all', 'event', 'persistent'])
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    mine: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: LiveBroadcastListResponseSchema,
})

export const putYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  json: LiveBroadcastSchema,
  response: LiveBroadcastSchema,
})

export const postYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  json: LiveBroadcastSchema,
  response: LiveBroadcastSchema,
})

export const deleteYoutubeV3LiveBroadcastsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
})

export const postYoutubeV3LiveBroadcastsBindHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    streamId: z.string().exactOptional(),
  }),
  response: LiveBroadcastSchema,
})

export const postYoutubeV3LiveBroadcastsCuepointHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    part: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: CuepointSchema,
  response: CuepointSchema,
})

export const postYoutubeV3LiveBroadcastsTransitionHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    broadcastStatus: z.enum(['statusUnspecified', 'testing', 'live', 'complete']),
    id: z.string(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  response: LiveBroadcastSchema,
})

export const postYoutubeV3LiveChatBansHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: LiveChatBanSchema,
  response: LiveChatBanSchema,
})

export const deleteYoutubeV3LiveChatBansHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
})

export const getYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    liveChatId: z.string(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    hl: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(200).max(2000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    profileImageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(16).max(720),
      )
      .exactOptional(),
  }),
  response: LiveChatMessageListResponseSchema,
})

export const postYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: LiveChatMessageSchema,
  response: LiveChatMessageSchema,
})

export const deleteYoutubeV3LiveChatMessagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
})

export const getYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    liveChatId: z.string(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: LiveChatModeratorListResponseSchema,
})

export const postYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: LiveChatModeratorSchema,
  response: LiveChatModeratorSchema,
})

export const deleteYoutubeV3LiveChatModeratorsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
})

export const getYoutubeV3LiveStreamsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    mine: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: LiveStreamListResponseSchema,
})

export const putYoutubeV3LiveStreamsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  json: LiveStreamSchema,
  response: LiveStreamSchema,
})

export const postYoutubeV3LiveStreamsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  json: LiveStreamSchema,
  response: LiveStreamSchema,
})

export const deleteYoutubeV3LiveStreamsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
})

export const getYoutubeV3MembersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    filterByMemberChannelId: z.string().exactOptional(),
    hasAccessToLevel: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    mode: z.enum(['listMembersModeUnknown', 'updates', 'all_current']).exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: MemberListResponseSchema,
})

export const getYoutubeV3MembershipsLevelsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: MembershipsLevelListResponseSchema,
})

export const getYoutubeV3PlaylistImagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    part: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PlaylistImageListResponseSchema,
})

export const putYoutubeV3PlaylistImagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    part: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PlaylistImageSchema,
  response: PlaylistImageSchema,
})

export const postYoutubeV3PlaylistImagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    part: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PlaylistImageSchema,
})

export const deleteYoutubeV3PlaylistImagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})

export const getYoutubeV3PlaylistItemsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    playlistId: z.string().exactOptional(),
    videoId: z.string().exactOptional(),
  }),
  response: PlaylistItemListResponseSchema,
})

export const putYoutubeV3PlaylistItemsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: PlaylistItemSchema,
  response: PlaylistItemSchema,
})

export const postYoutubeV3PlaylistItemsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: PlaylistItemSchema,
  response: PlaylistItemSchema,
})

export const deleteYoutubeV3PlaylistItemsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})

export const getYoutubeV3PlaylistsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    channelId: z.string().exactOptional(),
    hl: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    mine: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: PlaylistListResponseSchema,
})

export const putYoutubeV3PlaylistsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: PlaylistSchema,
  response: PlaylistSchema,
})

export const postYoutubeV3PlaylistsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
  }),
  json: PlaylistSchema,
  response: PlaylistSchema,
})

export const deleteYoutubeV3PlaylistsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})

export const getYoutubeV3SearchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    channelId: z.string().exactOptional(),
    channelType: z.enum(['channelTypeUnspecified', 'any', 'show']).exactOptional(),
    eventType: z.enum(['none', 'upcoming', 'live', 'completed']).exactOptional(),
    forContentOwner: z.stringbool().exactOptional(),
    forDeveloper: z.stringbool().exactOptional(),
    forMine: z.stringbool().exactOptional(),
    location: z.string().exactOptional(),
    locationRadius: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    order: z
      .enum([
        'searchSortUnspecified',
        'date',
        'rating',
        'viewCount',
        'relevance',
        'title',
        'videoCount',
      ])
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    publishedAfter: z.string().exactOptional(),
    publishedBefore: z.string().exactOptional(),
    q: z.string().exactOptional(),
    regionCode: z.string().exactOptional(),
    relevanceLanguage: z.string().exactOptional(),
    safeSearch: z
      .enum(['safeSearchSettingUnspecified', 'none', 'moderate', 'strict'])
      .exactOptional(),
    topicId: z.string().exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    videoCaption: z
      .enum(['videoCaptionUnspecified', 'any', 'closedCaption', 'none'])
      .exactOptional(),
    videoCategoryId: z.string().exactOptional(),
    videoDefinition: z.enum(['any', 'standard', 'high']).exactOptional(),
    videoDimension: z.enum(['any', '2d', '3d']).exactOptional(),
    videoDuration: z
      .enum(['videoDurationUnspecified', 'any', 'short', 'medium', 'long'])
      .exactOptional(),
    videoEmbeddable: z.enum(['videoEmbeddableUnspecified', 'any', 'true']).exactOptional(),
    videoLicense: z.enum(['any', 'youtube', 'creativeCommon']).exactOptional(),
    videoPaidProductPlacement: z
      .enum(['videoPaidProductPlacementUnspecified', 'any', 'true'])
      .exactOptional(),
    videoSyndicated: z.enum(['videoSyndicatedUnspecified', 'any', 'true']).exactOptional(),
    videoType: z.enum(['videoTypeUnspecified', 'any', 'movie', 'episode']).exactOptional(),
  }),
  response: SearchListResponseSchema,
})

export const getYoutubeV3SubscriptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    channelId: z.string().exactOptional(),
    forChannelId: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(50),
      )
      .exactOptional(),
    mine: z.stringbool().exactOptional(),
    myRecentSubscribers: z.stringbool().exactOptional(),
    mySubscribers: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    order: z
      .enum(['subscriptionOrderUnspecified', 'relevance', 'unread', 'alphabetical'])
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: SubscriptionListResponseSchema,
})

export const postYoutubeV3SubscriptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const deleteYoutubeV3SubscriptionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
  }),
})

export const getYoutubeV3SuperChatEventsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    hl: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: SuperChatEventListResponseSchema,
})

export const postYoutubeV3TestsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    externalChannelId: z.string().exactOptional(),
  }),
  json: TestItemSchema,
  response: TestItemSchema,
})

export const getYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    externalChannelId: z.string().exactOptional(),
    linkingToken: z.string().exactOptional(),
    type: z.enum(['linkUnspecified', 'channelToStoreLink']).exactOptional(),
  }),
  response: ThirdPartyLinkListResponseSchema,
})

export const putYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    externalChannelId: z.string().exactOptional(),
  }),
  json: ThirdPartyLinkSchema,
  response: ThirdPartyLinkSchema,
})

export const postYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    externalChannelId: z.string().exactOptional(),
  }),
  json: ThirdPartyLinkSchema,
  response: ThirdPartyLinkSchema,
})

export const deleteYoutubeV3ThirdPartyLinksHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    linkingToken: z.string(),
    type: z.enum(['linkUnspecified', 'channelToStoreLink']),
    externalChannelId: z.string().exactOptional(),
    part: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const postYoutubeV3ThumbnailsSetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    videoId: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  response: ThumbnailSetResponseSchema,
})

export const getYoutubeV3VideoAbuseReportReasonsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    hl: z.string().exactOptional(),
  }),
  response: VideoAbuseReportReasonListResponseSchema,
})

export const getYoutubeV3VideoCategoriesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    hl: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    regionCode: z.string().exactOptional(),
  }),
  response: VideoCategoryListResponseSchema,
})

export const getYoutubeV3VideosHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    chart: z.enum(['chartUnspecified', 'mostPopular']).exactOptional(),
    hl: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    locale: z.string().exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(72).max(8192),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(72).max(8192),
      )
      .exactOptional(),
    myRating: z.enum(['none', 'like', 'dislike']).exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    regionCode: z.string().exactOptional(),
    videoCategoryId: z.string().exactOptional(),
  }),
  response: VideoListResponseSchema,
})

export const putYoutubeV3VideosHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: VideoSchema,
  response: VideoSchema,
})

export const postYoutubeV3VideosHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    part: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    autoLevels: z.stringbool().exactOptional(),
    notifySubscribers: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    onBehalfOfContentOwnerChannel: z.string().exactOptional(),
    stabilize: z.stringbool().exactOptional(),
  }),
  response: VideoSchema,
})

export const deleteYoutubeV3VideosHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})

export const getYoutubeV3VideosGetRatingHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  response: VideoGetRatingResponseSchema,
})

export const postYoutubeV3VideosRateHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    id: z.string(),
    rating: z.enum(['none', 'like', 'dislike']),
  }),
})

export const postYoutubeV3VideosReportAbuseHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: VideoAbuseReportSchema,
})

export const postYoutubeV3WatermarksSetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    channelId: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})

export const postYoutubeV3WatermarksUnsetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    channelId: z.string(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
})
