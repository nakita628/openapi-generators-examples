import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const youtubeHandler = new Hono()
  .post(
    '/youtube/v3/abuseReports',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.abuseReports.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AbuseReportSchema)) },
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
      ],
      tags: ['abuseReports'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AbuseReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/activities',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.activities.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActivityListResponseSchema)),
            },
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
      tags: ['activities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          channelId: Type.Optional(Type.String()),
          home: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          pageToken: Type.Optional(Type.String()),
          publishedAfter: Type.Optional(Type.String()),
          publishedBefore: Type.Optional(Type.String()),
          regionCode: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CaptionListResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          videoId: Type.String(),
          id: Type.Optional(Type.Array(Type.String())),
          onBehalfOf: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CaptionSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOf: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CaptionSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOf: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          onBehalfOf: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          onBehalfOf: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          tfmt: Type.Optional(Type.String()),
          tlang: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChannelBannerResourceSchema)),
            },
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
          Oauth2: ['https://www.googleapis.com/auth/youtube.upload'],
          Oauth2c: ['https://www.googleapis.com/auth/youtube.upload'],
        },
      ],
      tags: ['channelBanners'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          channelId: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChannelSectionListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['channelSections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          channelId: Type.Optional(Type.String()),
          hl: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelSectionSchema)) },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['channelSections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChannelSectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/channelSections',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.channelSections.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelSectionSchema)) },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['channelSections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChannelSectionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelListResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          categoryId: Type.Optional(Type.String()),
          forHandle: Type.Optional(Type.String()),
          forUsername: Type.Optional(Type.String()),
          hl: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          managedByMe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mySubscribers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChannelSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/commentThreads',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.commentThreads.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentThreadListResponseSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          allThreadsRelatedToChannelId: Type.Optional(Type.String()),
          channelId: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          moderationStatus: Type.Optional(
            Type.Union([
              Type.Literal('published'),
              Type.Literal('heldForReview'),
              Type.Literal('likelySpam'),
              Type.Literal('rejected'),
            ]),
          ),
          order: Type.Optional(
            Type.Union([
              Type.Literal('orderUnspecified'),
              Type.Literal('time'),
              Type.Literal('relevance'),
            ]),
          ),
          pageToken: Type.Optional(Type.String()),
          searchTerms: Type.Optional(Type.String()),
          textFormat: Type.Optional(
            Type.Union([
              Type.Literal('textFormatUnspecified'),
              Type.Literal('html'),
              Type.Literal('plainText'),
            ]),
          ),
          videoId: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommentThreadSchema)) },
          },
          description: 'Successful response',
        },
      },
      tags: ['youtube'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CommentThreadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/commentThreads',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.commentThreads.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommentThreadSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CommentThreadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/comments',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.comments.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommentListResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          parentId: Type.Optional(Type.String()),
          textFormat: Type.Optional(
            Type.Union([
              Type.Literal('textFormatUnspecified'),
              Type.Literal('html'),
              Type.Literal('plainText'),
            ]),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CommentSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/comments',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.comments.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CommentSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CommentSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.Array(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.Array(Type.String()),
          moderationStatus: Type.Union([
            Type.Literal('published'),
            Type.Literal('heldForReview'),
            Type.Literal('likelySpam'),
            Type.Literal('rejected'),
          ]),
          banAuthor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(I18nLanguageListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['i18nLanguages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          hl: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(I18nRegionListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['i18nRegions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          hl: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LiveBroadcastListResponseSchema)),
            },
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
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          broadcastStatus: Type.Optional(
            Type.Union([
              Type.Literal('broadcastStatusFilterUnspecified'),
              Type.Literal('all'),
              Type.Literal('active'),
              Type.Literal('upcoming'),
              Type.Literal('completed'),
            ]),
          ),
          broadcastType: Type.Optional(
            Type.Union([
              Type.Literal('broadcastTypeFilterUnspecified'),
              Type.Literal('all'),
              Type.Literal('event'),
              Type.Literal('persistent'),
            ]),
          ),
          id: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveBroadcastSchema)) },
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
      ],
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveBroadcastSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveBroadcasts',
    describeRoute({
      description: 'Inserts a new stream for the authenticated user.',
      operationId: 'youtube.liveBroadcasts.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveBroadcastSchema)) },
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
      ],
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveBroadcastSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveBroadcastSchema)) },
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
      ],
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          streamId: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CuepointSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          part: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CuepointSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveBroadcasts/transition',
    describeRoute({
      description: 'Transition a broadcast to a given status.',
      operationId: 'youtube.liveBroadcasts.transition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveBroadcastSchema)) },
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
      ],
      tags: ['liveBroadcasts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          broadcastStatus: Type.Union([
            Type.Literal('statusUnspecified'),
            Type.Literal('testing'),
            Type.Literal('live'),
            Type.Literal('complete'),
          ]),
          id: Type.String(),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveChatBanSchema)) },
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
      ],
      tags: ['liveChatBans'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveChatBanSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LiveChatMessageListResponseSchema)),
            },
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
      tags: ['liveChatMessages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          liveChatId: Type.String(),
          part: Type.Array(Type.String()),
          hl: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 200,
                  () => 'must be >= 200',
                ),
                (value) => Number(value) <= 2000,
                () => 'must be <= 2000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          profileImageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 16,
                  () => 'must be >= 16',
                ),
                (value) => Number(value) <= 720,
                () => 'must be <= 720',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveChatMessageSchema)) },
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
      ],
      tags: ['liveChatMessages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveChatMessageSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LiveChatModeratorListResponseSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          liveChatId: Type.String(),
          part: Type.Array(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveChatModeratorSchema)) },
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
      ],
      tags: ['liveChatModerators'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveChatModeratorSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LiveStreamListResponseSchema)),
            },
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
      tags: ['liveStreams'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveStreamSchema)) },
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
      ],
      tags: ['liveStreams'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveStreamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/liveStreams',
    describeRoute({
      description: 'Inserts a new stream for the authenticated user.',
      operationId: 'youtube.liveStreams.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveStreamSchema)) },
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
      ],
      tags: ['liveStreams'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveStreamSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MemberListResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          filterByMemberChannelId: Type.Optional(Type.String()),
          hasAccessToLevel: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mode: Type.Optional(
            Type.Union([
              Type.Literal('listMembersModeUnknown'),
              Type.Literal('updates'),
              Type.Literal('all_current'),
            ]),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MembershipsLevelListResponseSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlaylistImageListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['playlistImages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          parent: Type.Optional(Type.String()),
          part: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaylistImageSchema)) },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['playlistImages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          part: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlaylistImageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/playlistImages',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlistImages.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaylistImageSchema)) },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['playlistImages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          part: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlaylistItemListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['playlistItems'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          playlistId: Type.Optional(Type.String()),
          videoId: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaylistItemSchema)) },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['playlistItems'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlaylistItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/playlistItems',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlistItems.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaylistItemSchema)) },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['playlistItems'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlaylistItemSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlaylistListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['playlists'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          channelId: Type.Optional(Type.String()),
          hl: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaylistSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlaylistSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/playlists',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.playlists.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaylistSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlaylistSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchListResponseSchema)) },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          channelId: Type.Optional(Type.String()),
          channelType: Type.Optional(
            Type.Union([
              Type.Literal('channelTypeUnspecified'),
              Type.Literal('any'),
              Type.Literal('show'),
            ]),
          ),
          eventType: Type.Optional(
            Type.Union([
              Type.Literal('none'),
              Type.Literal('upcoming'),
              Type.Literal('live'),
              Type.Literal('completed'),
            ]),
          ),
          forContentOwner: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          forDeveloper: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          forMine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          location: Type.Optional(Type.String()),
          locationRadius: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([
              Type.Literal('searchSortUnspecified'),
              Type.Literal('date'),
              Type.Literal('rating'),
              Type.Literal('viewCount'),
              Type.Literal('relevance'),
              Type.Literal('title'),
              Type.Literal('videoCount'),
            ]),
          ),
          pageToken: Type.Optional(Type.String()),
          publishedAfter: Type.Optional(Type.String()),
          publishedBefore: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          regionCode: Type.Optional(Type.String()),
          relevanceLanguage: Type.Optional(Type.String()),
          safeSearch: Type.Optional(
            Type.Union([
              Type.Literal('safeSearchSettingUnspecified'),
              Type.Literal('none'),
              Type.Literal('moderate'),
              Type.Literal('strict'),
            ]),
          ),
          topicId: Type.Optional(Type.String()),
          type: Type.Optional(Type.Array(Type.String())),
          videoCaption: Type.Optional(
            Type.Union([
              Type.Literal('videoCaptionUnspecified'),
              Type.Literal('any'),
              Type.Literal('closedCaption'),
              Type.Literal('none'),
            ]),
          ),
          videoCategoryId: Type.Optional(Type.String()),
          videoDefinition: Type.Optional(
            Type.Union([Type.Literal('any'), Type.Literal('standard'), Type.Literal('high')]),
          ),
          videoDimension: Type.Optional(
            Type.Union([Type.Literal('any'), Type.Literal('2d'), Type.Literal('3d')]),
          ),
          videoDuration: Type.Optional(
            Type.Union([
              Type.Literal('videoDurationUnspecified'),
              Type.Literal('any'),
              Type.Literal('short'),
              Type.Literal('medium'),
              Type.Literal('long'),
            ]),
          ),
          videoEmbeddable: Type.Optional(
            Type.Union([
              Type.Literal('videoEmbeddableUnspecified'),
              Type.Literal('any'),
              Type.Literal('true'),
            ]),
          ),
          videoLicense: Type.Optional(
            Type.Union([
              Type.Literal('any'),
              Type.Literal('youtube'),
              Type.Literal('creativeCommon'),
            ]),
          ),
          videoPaidProductPlacement: Type.Optional(
            Type.Union([
              Type.Literal('videoPaidProductPlacementUnspecified'),
              Type.Literal('any'),
              Type.Literal('true'),
            ]),
          ),
          videoSyndicated: Type.Optional(
            Type.Union([
              Type.Literal('videoSyndicatedUnspecified'),
              Type.Literal('any'),
              Type.Literal('true'),
            ]),
          ),
          videoType: Type.Optional(
            Type.Union([
              Type.Literal('videoTypeUnspecified'),
              Type.Literal('any'),
              Type.Literal('movie'),
              Type.Literal('episode'),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          channelId: Type.Optional(Type.String()),
          forChannelId: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          myRecentSubscribers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mySubscribers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([
              Type.Literal('subscriptionOrderUnspecified'),
              Type.Literal('relevance'),
              Type.Literal('unread'),
              Type.Literal('alphabetical'),
            ]),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SuperChatEventListResponseSchema)),
            },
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
      tags: ['superChatEvents'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          hl: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TestItemSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          externalChannelId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/youtube/v3/thirdPartyLinks',
    describeRoute({
      description: 'Retrieves a list of resources, possibly filtered.',
      operationId: 'youtube.thirdPartyLinks.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThirdPartyLinkListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['thirdPartyLinks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          externalChannelId: Type.Optional(Type.String()),
          linkingToken: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([Type.Literal('linkUnspecified'), Type.Literal('channelToStoreLink')]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThirdPartyLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      tags: ['thirdPartyLinks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          externalChannelId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ThirdPartyLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/thirdPartyLinks',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.thirdPartyLinks.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThirdPartyLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      tags: ['thirdPartyLinks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          externalChannelId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ThirdPartyLinkSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          linkingToken: Type.String(),
          type: Type.Union([Type.Literal('linkUnspecified'), Type.Literal('channelToStoreLink')]),
          externalChannelId: Type.Optional(Type.String()),
          part: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThumbnailSetResponseSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          videoId: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoAbuseReportReasonListResponseSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          hl: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoCategoryListResponseSchema)),
            },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['videoCategories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          hl: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          regionCode: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['videos'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          chart: Type.Optional(
            Type.Union([Type.Literal('chartUnspecified'), Type.Literal('mostPopular')]),
          ),
          hl: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          locale: Type.Optional(Type.String()),
          maxHeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 72,
                  () => 'must be >= 72',
                ),
                (value) => Number(value) <= 8192,
                () => 'must be <= 8192',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxWidth: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 72,
                  () => 'must be >= 72',
                ),
                (value) => Number(value) <= 8192,
                () => 'must be <= 8192',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          myRating: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('like'), Type.Literal('dislike')]),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          regionCode: Type.Optional(Type.String()),
          videoCategoryId: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VideoSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/youtube/v3/videos',
    describeRoute({
      description: 'Inserts a new resource into this collection.',
      operationId: 'youtube.videos.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VideoSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          part: Type.Array(Type.String()),
          autoLevels: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          notifySubscribers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
          onBehalfOfContentOwnerChannel: Type.Optional(Type.String()),
          stabilize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoGetRatingResponseSchema)),
            },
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
          Oauth2: ['https://www.googleapis.com/auth/youtubepartner'],
          Oauth2c: ['https://www.googleapis.com/auth/youtubepartner'],
        },
      ],
      tags: ['videos'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.Array(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
          rating: Type.Union([Type.Literal('none'), Type.Literal('like'), Type.Literal('dislike')]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoAbuseReportSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          channelId: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          channelId: Type.String(),
          onBehalfOfContentOwner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
