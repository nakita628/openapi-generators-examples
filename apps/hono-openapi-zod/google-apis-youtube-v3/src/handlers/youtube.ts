import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AbuseReportSchema,
  ActivityListResponseSchema,
  CaptionSchema,
  CaptionListResponseSchema,
  ChannelSchema,
  ChannelBannerResourceSchema,
  ChannelListResponseSchema,
  ChannelSectionSchema,
  ChannelSectionListResponseSchema,
  CommentSchema,
  CommentListResponseSchema,
  CommentThreadSchema,
  CommentThreadListResponseSchema,
  CuepointSchema,
  I18nLanguageListResponseSchema,
  I18nRegionListResponseSchema,
  LiveBroadcastSchema,
  LiveBroadcastListResponseSchema,
  LiveChatBanSchema,
  LiveChatMessageSchema,
  LiveChatMessageListResponseSchema,
  LiveChatModeratorSchema,
  LiveChatModeratorListResponseSchema,
  LiveStreamSchema,
  LiveStreamListResponseSchema,
  MemberListResponseSchema,
  MembershipsLevelListResponseSchema,
  PlaylistSchema,
  PlaylistImageSchema,
  PlaylistImageListResponseSchema,
  PlaylistItemSchema,
  PlaylistItemListResponseSchema,
  PlaylistListResponseSchema,
  SearchListResponseSchema,
  SubscriptionSchema,
  SubscriptionListResponseSchema,
  SuperChatEventListResponseSchema,
  TestItemSchema,
  ThirdPartyLinkSchema,
  ThirdPartyLinkListResponseSchema,
  ThumbnailSetResponseSchema,
  VideoSchema,
  VideoAbuseReportSchema,
  VideoAbuseReportReasonListResponseSchema,
  VideoCategoryListResponseSchema,
  VideoGetRatingResponseSchema,
  VideoListResponseSchema,
} from '../components'

export const youtubeHandler = new Hono()
  .post(
    '/youtube/v3/abuseReports',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.abuseReports.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AbuseReportSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['abuseReports'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', AbuseReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/activities',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.activities.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ActivityListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['activities'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        pageToken: z.string().exactOptional(),
        publishedAfter: z.string().exactOptional(),
        publishedBefore: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/captions',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.captions.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptionListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['captions'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/captions',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.captions.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptionSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['captions'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/captions',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.captions.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptionSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['captions'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/captions',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.captions.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['captions'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/captions/:id',
    describeRoute({
      description: 'Downloads a caption track.',
      operationId: 'youtube.captions.download',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['captions'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/channelBanners/insert',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.channelBanners.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelBannerResourceSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['channelBanners'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/channelSections',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.channelSections.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSectionListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['channelSections'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/channelSections',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.channelSections.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSectionSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['channelSections'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', ChannelSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/channelSections',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.channelSections.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSectionSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['channelSections'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', ChannelSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/channelSections',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.channelSections.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['channelSections'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/channels',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.channels.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['channels'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        mySubscribers: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/channels',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.channels.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['channels'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/commentThreads',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.commentThreads.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentThreadListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['commentThreads'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/commentThreads',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.youtube.v3.updateCommentThreads',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentThreadSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['youtube'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', CommentThreadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/commentThreads',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.commentThreads.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentThreadSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['commentThreads'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', CommentThreadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/comments',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.comments.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        textFormat: z.enum(['textFormatUnspecified', 'html', 'plainText']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/comments',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.comments.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/comments',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.comments.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/comments',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.comments.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/comments/markAsSpam',
    describeRoute({
      description:
        "Expresses the caller's opinion that one or more comments should be flagged as spam.",
      operationId: 'youtube.comments.markAsSpam',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/comments/setModerationStatus',
    describeRoute({
      description: 'Sets the moderation status of one or more comments.',
      operationId: 'youtube.comments.setModerationStatus',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.force-ssl'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.force-ssl'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/i18nLanguages',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.i18nLanguages.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(I18nLanguageListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['i18nLanguages'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/i18nRegions',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.i18nRegions.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(I18nRegionListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['i18nRegions'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/liveBroadcasts',
    describeRoute({
      description: 'Retrieve the list of broadcasts associated with the given channel.',
      operationId: 'youtube.liveBroadcasts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveBroadcastListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/liveBroadcasts',
    describeRoute({
      description: 'Updates an existing broadcast for the authenticated user.',
      operationId: 'youtube.liveBroadcasts.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveBroadcastSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', LiveBroadcastSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveBroadcasts',
    describeRoute({
      description: 'Inserts a new stream for the authenticated user.',
      operationId: 'youtube.liveBroadcasts.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveBroadcastSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', LiveBroadcastSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/liveBroadcasts',
    describeRoute({
      description: 'Delete a given broadcast.',
      operationId: 'youtube.liveBroadcasts.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveBroadcasts/bind',
    describeRoute({
      description: 'Bind a broadcast to a stream.',
      operationId: 'youtube.liveBroadcasts.bind',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveBroadcastSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveBroadcasts/cuepoint',
    describeRoute({
      description: 'Insert cuepoints in a broadcast',
      operationId: 'youtube.liveBroadcasts.insertCuepoint',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CuepointSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', CuepointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveBroadcasts/transition',
    describeRoute({
      description: 'Transition a broadcast to a given status.',
      operationId: 'youtube.liveBroadcasts.transition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveBroadcastSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveChat/bans',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.liveChatBans.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveChatBanSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveChatBans'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', LiveChatBanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/liveChat/bans',
    describeRoute({
      description: 'Deletes a chat ban.',
      operationId: 'youtube.liveChatBans.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['liveChatBans'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/liveChat/messages',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.liveChatMessages.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveChatMessageListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveChatMessages'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(200).max(2000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        profileImageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(16).max(720),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveChat/messages',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.liveChatMessages.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveChatMessageSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveChatMessages'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', LiveChatMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/liveChat/messages',
    describeRoute({
      description: 'Deletes a chat message.',
      operationId: 'youtube.liveChatMessages.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['liveChatMessages'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/liveChat/moderators',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.liveChatModerators.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LiveChatModeratorListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['liveChatModerators'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveChat/moderators',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.liveChatModerators.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveChatModeratorSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveChatModerators'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', LiveChatModeratorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/liveChat/moderators',
    describeRoute({
      description: 'Deletes a chat moderator.',
      operationId: 'youtube.liveChatModerators.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['liveChatModerators'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/liveStreams',
    describeRoute({
      description: 'Retrieve the list of streams associated with the given channel. --',
      operationId: 'youtube.liveStreams.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveStreamListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveStreams'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/liveStreams',
    describeRoute({
      description: 'Updates an existing stream for the authenticated user.',
      operationId: 'youtube.liveStreams.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveStreamSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveStreams'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', LiveStreamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveStreams',
    describeRoute({
      description: 'Inserts a new stream for the authenticated user.',
      operationId: 'youtube.liveStreams.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveStreamSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['liveStreams'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', LiveStreamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/liveStreams',
    describeRoute({
      description: 'Deletes an existing stream for the authenticated user.',
      operationId: 'youtube.liveStreams.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['liveStreams'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/members',
    describeRoute({
      description: 'Retrieves a list of members that match the request criteria for a channel.',
      operationId: 'youtube.members.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
        },
      ],
      tags: ['members'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        mode: z.enum(['listMembersModeUnknown', 'updates', 'all_current']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/membershipsLevels',
    describeRoute({
      description: 'Retrieves a list of all pricing levels offered by a creator to the fans.',
      operationId: 'youtube.membershipsLevels.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MembershipsLevelListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.channel-memberships.creator'],
        },
      ],
      tags: ['membershipsLevels'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/playlistImages',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.playlistImages.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistImageListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlistImages'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/playlistImages',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.playlistImages.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistImageSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlistImages'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', PlaylistImageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/playlistImages',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlistImages.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistImageSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlistImages'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/playlistImages',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.playlistImages.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['playlistImages'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/playlistItems',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.playlistItems.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistItemListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlistItems'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        playlistId: z.string().exactOptional(),
        videoId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/playlistItems',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.playlistItems.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistItemSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlistItems'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', PlaylistItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/playlistItems',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlistItems.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistItemSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlistItems'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', PlaylistItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/playlistItems',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.playlistItems.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['playlistItems'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/playlists',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.playlists.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlists'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/playlists',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.playlists.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlists'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', PlaylistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/playlists',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlists.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['playlists'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', PlaylistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/playlists',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.playlists.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['playlists'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/search',
    describeRoute({
      description: 'Retrieves a list of search resources',
      operationId: 'youtube.search.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['search'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/subscriptions',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.subscriptions.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/subscriptions',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.subscriptions.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/subscriptions',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.subscriptions.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/superChatEvents',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.superChatEvents.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SuperChatEventListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['superChatEvents'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/tests',
    describeRoute({
      description: 'POST method.',
      operationId: 'youtube.tests.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestItemSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/youtube.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.readonly'],
        },
      ],
      tags: ['tests'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', TestItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/thirdPartyLinks',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.thirdPartyLinks.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThirdPartyLinkListResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['thirdPartyLinks'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/thirdPartyLinks',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.thirdPartyLinks.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThirdPartyLinkSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['thirdPartyLinks'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', ThirdPartyLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/thirdPartyLinks',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.thirdPartyLinks.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThirdPartyLinkSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['thirdPartyLinks'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', ThirdPartyLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/thirdPartyLinks',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.thirdPartyLinks.delete',
      responses: { '200': { description: 'Successful response' } },
      tags: ['thirdPartyLinks'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/thumbnails/set',
    describeRoute({
      description:
        "As this is not an insert in a strict sense (it supports uploading/setting of a thumbnail for multiple videos, which doesn't result in creation of a single resource), I use a custom verb here.",
      operationId: 'youtube.thumbnails.set',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThumbnailSetResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['thumbnails'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/videoAbuseReportReasons',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.videoAbuseReportReasons.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VideoAbuseReportReasonListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['videoAbuseReportReasons'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/videoCategories',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.videoCategories.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoCategoryListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['videoCategories'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/videos',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.videos.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['videos'],
    }),
    validator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(72).max(8192),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(72).max(8192),
          )
          .exactOptional(),
        myRating: z.enum(['none', 'like', 'dislike']).exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        videoCategoryId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/youtube/v3/videos',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'youtube.videos.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['videos'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/videos',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.videos.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['videos'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/youtube/v3/videos',
    describeRoute({
      description: 'Deletes a resource.',
      operationId: 'youtube.videos.delete',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['videos'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/videos/getRating',
    describeRoute({
      description:
        'Retrieves the ratings that the authorized user gave to a list of specified videos.',
      operationId: 'youtube.videos.getRating',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoGetRatingResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['videos'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/videos/rate',
    describeRoute({
      description: 'Adds a like or dislike rating to a video or removes a rating from a video.',
      operationId: 'youtube.videos.rate',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['videos'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/videos/reportAbuse',
    describeRoute({
      description: 'Report abuse for a video.',
      operationId: 'youtube.videos.reportAbuse',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['videos'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    validator('json', VideoAbuseReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/watermarks/set',
    describeRoute({
      description: 'Allows upload of watermark image and setting it for a channel.',
      operationId: 'youtube.watermarks.set',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['watermarks'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/watermarks/unset',
    describeRoute({
      description: 'Allows removal of channel watermark.',
      operationId: 'youtube.watermarks.unset',
      responses: { '200': { description: 'Successful response' } },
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
      tags: ['watermarks'],
    }),
    validator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
