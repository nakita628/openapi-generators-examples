import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
        'banAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
        'myRecentSubscribers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'mySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'order?': "'subscriptionOrderUnspecified' | 'relevance' | 'unread' | 'alphabetical'",
        'pageToken?': 'string',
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
        'autoLevels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'notifySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': 'string',
        'onBehalfOfContentOwnerChannel?': 'string',
        'stabilize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
