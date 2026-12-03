import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddOrDeleteRulesRequestSchema,
  AddOrDeleteRulesResponseSchema,
  BlockUserMutationResponseSchema,
  BlockUserRequestSchema,
  BookmarkAddRequestSchema,
  BookmarkMutationResponseSchema,
  CreateComplianceJobRequestSchema,
  CreateComplianceJobResponseSchema,
  CreateDmConversationRequestSchema,
  CreateDmEventResponseSchema,
  CreateMessageRequestSchema,
  DmConversationIdSchema,
  ErrorSchema,
  FilteredStreamingTweetResponseSchema,
  Get2ComplianceJobsIdResponseSchema,
  Get2ComplianceJobsResponseSchema,
  Get2DmConversationsIdDmEventsResponseSchema,
  Get2DmConversationsWithParticipantIdDmEventsResponseSchema,
  Get2DmEventsResponseSchema,
  Get2ListsIdFollowersResponseSchema,
  Get2ListsIdMembersResponseSchema,
  Get2ListsIdResponseSchema,
  Get2ListsIdTweetsResponseSchema,
  Get2SpacesByCreatorIdsResponseSchema,
  Get2SpacesIdBuyersResponseSchema,
  Get2SpacesIdResponseSchema,
  Get2SpacesIdTweetsResponseSchema,
  Get2SpacesResponseSchema,
  Get2SpacesSearchResponseSchema,
  Get2TweetsCountsAllResponseSchema,
  Get2TweetsCountsRecentResponseSchema,
  Get2TweetsIdLikingUsersResponseSchema,
  Get2TweetsIdQuoteTweetsResponseSchema,
  Get2TweetsIdResponseSchema,
  Get2TweetsIdRetweetedByResponseSchema,
  Get2TweetsResponseSchema,
  Get2TweetsSample10StreamResponseSchema,
  Get2TweetsSearchAllResponseSchema,
  Get2TweetsSearchRecentResponseSchema,
  Get2UsersByResponseSchema,
  Get2UsersByUsernameUsernameResponseSchema,
  Get2UsersIdBlockingResponseSchema,
  Get2UsersIdBookmarksResponseSchema,
  Get2UsersIdFollowedListsResponseSchema,
  Get2UsersIdFollowersResponseSchema,
  Get2UsersIdFollowingResponseSchema,
  Get2UsersIdLikedTweetsResponseSchema,
  Get2UsersIdListMembershipsResponseSchema,
  Get2UsersIdMentionsResponseSchema,
  Get2UsersIdMutingResponseSchema,
  Get2UsersIdOwnedListsResponseSchema,
  Get2UsersIdPinnedListsResponseSchema,
  Get2UsersIdResponseSchema,
  Get2UsersIdTimelinesReverseChronologicalResponseSchema,
  Get2UsersIdTweetsResponseSchema,
  Get2UsersMeResponseSchema,
  Get2UsersResponseSchema,
  JobIdSchema,
  ListAddUserRequestSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListDeleteResponseSchema,
  ListFollowedRequestSchema,
  ListFollowedResponseSchema,
  ListIdSchema,
  ListMutateResponseSchema,
  ListPinnedRequestSchema,
  ListPinnedResponseSchema,
  ListUnpinResponseSchema,
  ListUpdateRequestSchema,
  ListUpdateResponseSchema,
  MuteUserMutationResponseSchema,
  MuteUserRequestSchema,
  PaginationToken32Schema,
  PaginationToken36Schema,
  PaginationTokenLongSchema,
  ProblemSchema,
  RuleIdSchema,
  RulesLookupResponseSchema,
  StreamingTweetResponseSchema,
  TweetComplianceStreamResponseSchema,
  TweetCreateRequestSchema,
  TweetCreateResponseSchema,
  TweetDeleteResponseSchema,
  TweetHideRequestSchema,
  TweetHideResponseSchema,
  TweetIdSchema,
  TweetLabelStreamResponseSchema,
  UserComplianceStreamResponseSchema,
  UserIdSchema,
  UserIdMatchesAuthenticatedUserSchema,
  UsersFollowingCreateRequestSchema,
  UsersFollowingCreateResponseSchema,
  UsersFollowingDeleteResponseSchema,
  UsersLikesCreateRequestSchema,
  UsersLikesCreateResponseSchema,
  UsersLikesDeleteResponseSchema,
  UsersRetweetsCreateRequestSchema,
  UsersRetweetsCreateResponseSchema,
  UsersRetweetsDeleteResponseSchema,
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

export const _2Handler = new Hono()
  .get(
    '/2/compliance/jobs',
    describeRoute({
      description: 'Returns recent Compliance Jobs for a given job type and optional job status',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/api-reference/get-compliance-jobs',
      },
      operationId: 'listBatchComplianceJobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2ComplianceJobsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'List Compliance Jobs',
      tags: ['Compliance'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal('tweets'), Type.Literal('users')]),
          status: Type.Optional(
            Type.Union([
              Type.Literal('created'),
              Type.Literal('in_progress'),
              Type.Literal('failed'),
              Type.Literal('complete'),
            ]),
          ),
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
                examples: [
                  [
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/compliance/jobs',
    describeRoute({
      description: 'Creates a compliance for the given job type',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/api-reference/post-compliance-jobs',
      },
      operationId: 'createBatchComplianceJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateComplianceJobResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Create compliance job',
      tags: ['Compliance'],
    }),
    validator('json', toStandardSchemaV1(CreateComplianceJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id',
    describeRoute({
      description: 'Returns a single Compliance Job by ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/compliance/batch-compliance/api-reference/get-compliance-jobs-id',
      },
      operationId: 'getBatchComplianceJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2ComplianceJobsIdResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Get Compliance Job',
      tags: ['Compliance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: JobIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'compliance_job.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('download_expires_at'),
                Type.Literal('download_url'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('resumable'),
                Type.Literal('status'),
                Type.Literal('type'),
                Type.Literal('upload_expires_at'),
                Type.Literal('upload_url'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a ComplianceJob object.',
                examples: [
                  [
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations',
    describeRoute({
      description: 'Creates a new DM Conversation.',
      operationId: 'dmConversationIdCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDmEventResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Create a new DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('json', toStandardSchemaV1(CreateDmConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    describeRoute({
      description: 'Returns DM Events for a DM Conversation',
      operationId: 'getDmConversationsWithParticipantIdDmEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Get2DmConversationsWithParticipantIdDmEventsResponseSchema),
              ),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Get DM Events for a DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ participant_id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationToken32Schema),
          event_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('MessageCreate'),
                Type.Literal('ParticipantsJoin'),
                Type.Literal('ParticipantsLeave'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                examples: [['MessageCreate', 'ParticipantsLeave']],
                default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
              },
            ),
          ),
          'dm_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('created_at'),
                Type.Literal('dm_conversation_id'),
                Type.Literal('event_type'),
                Type.Literal('id'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_tweets'),
                Type.Literal('sender_id'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a DmEvent object.',
                examples: [
                  [
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'event_type',
                    'id',
                    'participant_ids',
                    'referenced_tweets',
                    'sender_id',
                    'text',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('sender_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_tweets.id',
                    'sender_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    describeRoute({
      description: 'Creates a new message for a DM Conversation with a participant user by ID',
      operationId: 'dmConversationWithUserEventIdCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDmEventResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Send a new message to a user',
      tags: ['Direct Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ participant_id: UserIdSchema }))),
    validator('json', toStandardSchemaV1(CreateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    describeRoute({
      description: 'Creates a new message for a DM Conversation specified by DM Conversation ID',
      operationId: 'dmConversationByIdEventIdCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDmEventResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Send a new message to a DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dm_conversation_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    describeRoute({
      description: 'Returns DM Events for a DM Conversation',
      operationId: 'getDmConversationsIdDmEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2DmConversationsIdDmEventsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Get DM Events for a DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: DmConversationIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationToken32Schema),
          event_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('MessageCreate'),
                Type.Literal('ParticipantsJoin'),
                Type.Literal('ParticipantsLeave'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                examples: [['MessageCreate', 'ParticipantsLeave']],
                default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
              },
            ),
          ),
          'dm_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('created_at'),
                Type.Literal('dm_conversation_id'),
                Type.Literal('event_type'),
                Type.Literal('id'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_tweets'),
                Type.Literal('sender_id'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a DmEvent object.',
                examples: [
                  [
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'event_type',
                    'id',
                    'participant_ids',
                    'referenced_tweets',
                    'sender_id',
                    'text',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('sender_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_tweets.id',
                    'sender_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    describeRoute({
      description: 'Returns recent DM Events across DM conversations',
      operationId: 'getDmEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2DmEventsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Get recent DM Events',
      tags: ['Direct Messages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationToken32Schema),
          event_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('MessageCreate'),
                Type.Literal('ParticipantsJoin'),
                Type.Literal('ParticipantsLeave'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                examples: [['MessageCreate', 'ParticipantsLeave']],
                default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
              },
            ),
          ),
          'dm_event.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('created_at'),
                Type.Literal('dm_conversation_id'),
                Type.Literal('event_type'),
                Type.Literal('id'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_tweets'),
                Type.Literal('sender_id'),
                Type.Literal('text'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a DmEvent object.',
                examples: [
                  [
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'event_type',
                    'id',
                    'participant_ids',
                    'referenced_tweets',
                    'sender_id',
                    'text',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('participant_ids'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('sender_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_tweets.id',
                    'sender_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists',
    describeRoute({
      description: 'Creates a new List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/manage-lists/api-reference/post-lists',
      },
      operationId: 'listIdCreate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListCreateResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.read', 'list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Create List',
      tags: ['Lists'],
    }),
    validator('json', toStandardSchemaV1(ListCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id',
    describeRoute({
      description: 'Returns a List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-lookup/api-reference/get-lists-id',
      },
      operationId: 'listIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Get2ListsIdResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'List lookup by List ID.',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('owner_id'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['owner_id']],
            }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    describeRoute({
      description: 'Update a List that you own.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/manage-lists/api-reference/put-lists-id',
      },
      operationId: 'listIdUpdate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListUpdateResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Update List.',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator('json', toStandardSchemaV1(ListUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id',
    describeRoute({
      description: 'Delete a List that you own.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/manage-lists/api-reference/delete-lists-id',
      },
      operationId: 'listIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListDeleteResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Delete List',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/followers',
    describeRoute({
      description: 'Returns a list of Users that follow a List by the provided List ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/follows/api-reference/get-users-id-followers',
      },
      operationId: 'listGetFollowers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2ListsIdFollowersResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Returns User objects that follow a List by the provided List ID',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationTokenLongSchema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    describeRoute({
      description: 'Returns a list of Users that are members of a List by the provided List ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-members/api-reference/get-users-id-list_memberships',
      },
      operationId: 'listGetMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2ListsIdMembersResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Returns User objects that are members of a List by the provided List ID.',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationTokenLongSchema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    describeRoute({
      description: 'Causes a User to become a member of a List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-members/api-reference/post-lists-id-members',
      },
      operationId: 'listAddMember',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListMutateResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Add a List member',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator('json', toStandardSchemaV1(ListAddUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    describeRoute({
      description: 'Causes a User to be removed from the members of a List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-members/api-reference/delete-lists-id-members-user_id',
      },
      operationId: 'listRemoveMember',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListMutateResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Remove a List member',
      tags: ['Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: ListIdSchema, user_id: UserIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    describeRoute({
      description: 'Returns a list of Tweets associated with the provided List ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-tweets/api-reference/get-lists-id-tweets',
      },
      operationId: 'listsIdTweets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2ListsIdTweetsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'List Tweets timeline by List ID.',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: ListIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationToken36Schema),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/openapi.json',
    describeRoute({
      description:
        'Full OpenAPI Specification in JSON format. (See https://github.com/OAI/OpenAPI-Specification/blob/master/README.md)',
      operationId: 'getOpenApiSpec',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'The request was successful',
        },
      },
      summary: 'Returns the OpenAPI Specification document.',
      tags: ['General'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces',
    describeRoute({
      description:
        'Returns a variety of information about the Spaces specified by the requested IDs',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/lookup/api-reference/get-spaces',
      },
      operationId: 'findSpacesByIds',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Get2SpacesResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
      summary: 'Space lookup up Space IDs',
      tags: ['Spaces'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(
            Type.String({
              pattern: '^[a-zA-Z0-9]{1,13}$',
              description: 'The unique identifier of this Space.',
              examples: ['1SLjjRYNejbKM'],
            }),
            { minItems: 1, maxItems: 100 },
          ),
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('creator_id'),
                Type.Literal('ended_at'),
                Type.Literal('host_ids'),
                Type.Literal('id'),
                Type.Literal('invited_user_ids'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('speaker_ids'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('topic_ids'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
                examples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
                examples: [['description', 'id', 'name']],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    describeRoute({
      description:
        'Returns a variety of information about the Spaces created by the provided User IDs',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/lookup/api-reference/get-spaces-by-creator-ids',
      },
      operationId: 'findSpacesByCreatorIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2SpacesByCreatorIdsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
      summary: 'Space lookup by their creators',
      tags: ['Spaces'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          user_ids: Type.Array(UserIdSchema, { minItems: 1, maxItems: 100 }),
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('creator_id'),
                Type.Literal('ended_at'),
                Type.Literal('host_ids'),
                Type.Literal('id'),
                Type.Literal('invited_user_ids'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('speaker_ids'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('topic_ids'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
                examples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
                examples: [['description', 'id', 'name']],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    describeRoute({
      description: 'Returns Spaces that match the provided query.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/search/api-reference/get-spaces-search',
      },
      operationId: 'searchSpaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2SpacesSearchResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
      summary: 'Search for Spaces',
      tags: ['Spaces'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({ minLength: 1, maxLength: 2048, examples: ['crypto'] }),
          state: Type.Optional(
            Type.Union([Type.Literal('live'), Type.Literal('scheduled'), Type.Literal('all')], {
              default: 'all',
            }),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('creator_id'),
                Type.Literal('ended_at'),
                Type.Literal('host_ids'),
                Type.Literal('id'),
                Type.Literal('invited_user_ids'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('speaker_ids'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('topic_ids'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
                examples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
                examples: [['description', 'id', 'name']],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    describeRoute({
      description: 'Returns a variety of information about the Space specified by the requested ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/lookup/api-reference/get-spaces-id',
      },
      operationId: 'findSpaceById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2SpacesIdResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
      summary: 'Space lookup by Space ID',
      tags: ['Spaces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[a-zA-Z0-9]{1,13}$',
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'space.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('creator_id'),
                Type.Literal('ended_at'),
                Type.Literal('host_ids'),
                Type.Literal('id'),
                Type.Literal('invited_user_ids'),
                Type.Literal('is_ticketed'),
                Type.Literal('lang'),
                Type.Literal('participant_count'),
                Type.Literal('scheduled_start'),
                Type.Literal('speaker_ids'),
                Type.Literal('started_at'),
                Type.Literal('state'),
                Type.Literal('subscriber_count'),
                Type.Literal('title'),
                Type.Literal('topic_ids'),
                Type.Literal('updated_at'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Space object.',
                examples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('creator_id'),
                Type.Literal('host_ids'),
                Type.Literal('invited_user_ids'),
                Type.Literal('speaker_ids'),
                Type.Literal('topic_ids'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'topic.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Topic object.',
                examples: [['description', 'id', 'name']],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    describeRoute({
      description: 'Retrieves the list of Users who purchased a ticket to the given space',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/lookup/api-reference/get-spaces-id-buyers',
      },
      operationId: 'spaceBuyers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2SpacesIdBuyersResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] }],
      summary: 'Retrieve the list of Users who purchased a ticket to the given space',
      tags: ['Spaces', 'Tweets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[a-zA-Z0-9]{1,13}$',
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pagination_token: Type.Optional(PaginationToken32Schema),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    describeRoute({
      description: 'Retrieves Tweets shared in the specified Space.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/spaces/lookup/api-reference/get-spaces-id-tweets',
      },
      operationId: 'spaceTweets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2SpacesIdTweetsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
      summary: 'Retrieve Tweets from a Space.',
      tags: ['Spaces', 'Tweets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[a-zA-Z0-9]{1,13}$',
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    describeRoute({
      description:
        'Returns a variety of information about the Tweet specified by the requested ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/lookup/api-reference/get-tweets',
      },
      operationId: 'findTweetsById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Get2TweetsResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Tweet lookup by Tweet IDs',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(TweetIdSchema, { minItems: 1, maxItems: 100 }),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets',
    describeRoute({
      description: 'Causes the User to create a Tweet under the authorized account.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/manage-tweets/api-reference/post-tweets',
      },
      operationId: 'createTweet',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TweetCreateResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Creation of a Tweet',
      tags: ['Tweets'],
    }),
    validator('json', toStandardSchemaV1(TweetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/compliance/stream',
    describeRoute({
      description: 'Streams 100% of compliance data for Tweets',
      operationId: 'getTweetsComplianceStream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TweetComplianceStreamResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Tweets Compliance stream',
      tags: ['Compliance'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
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
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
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
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    describeRoute({
      description: 'Returns Tweet Counts that match a search query.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/search/api-reference/get-tweets-search-all',
      },
      operationId: 'tweetCountsFullArchiveSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsCountsAllResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Full archive search counts',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({
            minLength: 1,
            maxLength: 4096,
            examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(TweetIdSchema),
          until_id: Type.Optional(TweetIdSchema),
          next_token: Type.Optional(PaginationToken36Schema),
          pagination_token: Type.Optional(PaginationToken36Schema),
          granularity: Type.Optional(
            Type.Union([Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day')], {
              default: 'hour',
            }),
          ),
          'search_count.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('end'), Type.Literal('start'), Type.Literal('tweet_count')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a SearchCount object.',
                examples: [['end', 'start', 'tweet_count']],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    describeRoute({
      description: 'Returns Tweet Counts from the last 7 days that match a search query.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/counts/api-reference/get-tweets-counts-recent',
      },
      operationId: 'tweetCountsRecentSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsCountsRecentResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Recent search counts',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({
            minLength: 1,
            maxLength: 4096,
            examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(TweetIdSchema),
          until_id: Type.Optional(TweetIdSchema),
          next_token: Type.Optional(PaginationToken36Schema),
          pagination_token: Type.Optional(PaginationToken36Schema),
          granularity: Type.Optional(
            Type.Union([Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day')], {
              default: 'hour',
            }),
          ),
          'search_count.fields': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('end'), Type.Literal('start'), Type.Literal('tweet_count')]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a SearchCount object.',
                examples: [['end', 'start', 'tweet_count']],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    describeRoute({
      description: 'Streams 100% of public Tweets.',
      operationId: 'getTweetsFirehoseStream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamingTweetResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Firehose stream',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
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
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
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
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    describeRoute({
      description: 'Streams 100% of labeling events applied to Tweets',
      operationId: 'getTweetsLabelStream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TweetLabelStreamResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Tweets Label stream',
      tags: ['Compliance'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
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
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    describeRoute({
      description: 'Streams a deterministic 1% of public Tweets.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/volume-streams/api-reference/get-tweets-sample-stream',
      },
      operationId: 'sampleStream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamingTweetResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Sample stream',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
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
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    describeRoute({
      description: 'Streams a deterministic 10% of public Tweets.',
      operationId: 'getTweetsSample10Stream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsSample10StreamResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Sample 10% stream',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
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
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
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
              (value) => Number(value) <= 2,
              () => 'must be <= 2',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    describeRoute({
      description: 'Returns Tweets that match a search query.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/search/api-reference/get-tweets-search-all',
      },
      operationId: 'tweetsFullarchiveSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsSearchAllResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Full-archive search',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({
            minLength: 1,
            maxLength: 4096,
            examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(TweetIdSchema),
          until_id: Type.Optional(TweetIdSchema),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_token: Type.Optional(PaginationToken36Schema),
          pagination_token: Type.Optional(PaginationToken36Schema),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('recency'), Type.Literal('relevancy')]),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    describeRoute({
      description: 'Returns Tweets from the last 7 days that match a search query.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/search/api-reference/get-tweets-search-recent',
      },
      operationId: 'tweetsRecentSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsSearchRecentResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Recent search',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String({
            minLength: 1,
            maxLength: 4096,
            examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          since_id: Type.Optional(TweetIdSchema),
          until_id: Type.Optional(TweetIdSchema),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_token: Type.Optional(PaginationToken36Schema),
          pagination_token: Type.Optional(PaginationToken36Schema),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('recency'), Type.Literal('relevancy')]),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    describeRoute({
      description: "Streams Tweets matching the stream's active rule set.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/filtered-stream/api-reference/get-tweets-search-stream',
      },
      operationId: 'searchStream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FilteredStreamingTweetResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Filtered stream',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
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
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    describeRoute({
      description:
        "Returns rules from a User's active rule set. Users can fetch all of their rules or a subset, specified by the provided rule ids.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/filtered-stream/api-reference/get-tweets-search-stream-rules',
      },
      operationId: 'getRules',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RulesLookupResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Rules lookup',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(Type.Array(RuleIdSchema)),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(Type.String({ minLength: 16, maxLength: 16 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    describeRoute({
      description:
        "Add or delete rules from a User's active rule set. Users can provide unique, optionally tagged rules to add. Users can delete their entire rule set or a subset specified by rule ids or values.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/filtered-stream/api-reference/post-tweets-search-stream-rules',
      },
      operationId: 'addOrDeleteRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddOrDeleteRulesResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Add/Delete rules',
      tags: ['Tweets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dry_run: Type.Optional(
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
    validator('json', toStandardSchemaV1(AddOrDeleteRulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    describeRoute({
      description:
        'Returns a variety of information about the Tweet specified by the requested ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/lookup/api-reference/get-tweets-id',
      },
      operationId: 'findTweetById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsIdResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Tweet lookup by Tweet ID',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TweetIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/:id',
    describeRoute({
      description: 'Delete specified Tweet (in the path) by ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/manage-tweets/api-reference/delete-tweets-id',
      },
      operationId: 'deleteTweetById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TweetDeleteResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Tweet delete by Tweet ID',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TweetIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/liking_users',
    describeRoute({
      description: 'Returns a list of Users that have liked the provided Tweet ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/likes/api-reference/get-tweets-id-liking_users',
      },
      operationId: 'tweetsIdLikingUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsIdLikingUsersResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['like.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Returns User objects that have liked the provided Tweet ID',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TweetIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationToken36Schema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    describeRoute({
      description:
        'Returns a variety of information about each Tweet that quotes the Tweet specified by the requested ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/quote-tweets/api-reference/get-tweets-id-quote_tweets',
      },
      operationId: 'findTweetsThatQuoteATweet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsIdQuoteTweetsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Retrieve Tweets that quote a Tweet.',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TweetIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationToken36Schema),
          exclude: Type.Optional(
            Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
              minItems: 1,
              uniqueItems: true,
              examples: [['replies', 'retweets']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    describeRoute({
      description: 'Returns a list of Users that have retweeted the provided Tweet ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/retweets/api-reference/get-tweets-id-retweeted_by',
      },
      operationId: 'tweetsIdRetweetingUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2TweetsIdRetweetedByResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Returns User objects that have retweeted the provided Tweet ID',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TweetIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationToken36Schema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    describeRoute({
      description: 'Hides or unhides a reply to an owned conversation.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/hide-replies/api-reference/put-tweets-id-hidden',
      },
      operationId: 'hideReplyById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TweetHideResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['tweet.moderate.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Hide replies',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tweet_id: TweetIdSchema }))),
    validator('json', toStandardSchemaV1(TweetHideRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    describeRoute({
      description: 'This endpoint returns information about Users. Specify Users by their ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/lookup/api-reference/get-users',
      },
      operationId: 'findUsersById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Get2UsersResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'User lookup by IDs',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(UserIdSchema, { minItems: 1, maxItems: 100 }),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    describeRoute({
      description:
        'This endpoint returns information about Users. Specify Users by their username.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/lookup/api-reference/get-users-by',
      },
      operationId: 'findUsersByUsername',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Get2UsersByResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'User lookup by usernames',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          usernames: Type.Array(
            Type.String({
              pattern: '^[A-Za-z0-9_]{1,15}$',
              description: 'The Twitter handle (screen name) of this User.',
            }),
            { minItems: 1, maxItems: 100, examples: ['TwitterDev,TwitterAPI'] },
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    describeRoute({
      description: 'This endpoint returns information about a User. Specify User by username.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/lookup/api-reference/get-users-by-username-username',
      },
      operationId: 'findUserByUsername',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersByUsernameUsernameResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'User lookup by username',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ username: Type.String({ pattern: '^[A-Za-z0-9_]{1,15}$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    describeRoute({
      description: 'Streams 100% of compliance data for Users',
      operationId: 'getUsersComplianceStream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserComplianceStreamResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Users Compliance stream',
      tags: ['Compliance'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          backfill_minutes: Type.Optional(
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
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Codec(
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
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    describeRoute({
      description: 'This endpoint returns information about the requesting User.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/lookup/api-reference/get-users-me',
      },
      operationId: 'findMyUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Get2UsersMeResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'User lookup me',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    describeRoute({
      description: 'This endpoint returns information about a User. Specify User by ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/lookup/api-reference/get-users-id',
      },
      operationId: 'findUserById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Get2UsersIdResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'User lookup by ID',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    describeRoute({
      description: 'Returns a list of Users that are blocked by the provided User ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/blocks/api-reference/get-users-blocking',
      },
      operationId: 'usersIdBlocking',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdBlockingResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['block.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Returns User objects that are blocked by provided User ID',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationToken32Schema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    describeRoute({
      description:
        'Causes the User (in the path) to block the target User. The User (in the path) must match the User context authorizing the request',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/blocks/api-reference/post-users-user_id-blocking',
      },
      operationId: 'usersIdBlock',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockUserMutationResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['block.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Block User by User ID',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(BlockUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    describeRoute({
      description: 'Returns Tweet objects that have been bookmarked by the requesting User',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/bookmarks/api-reference/get-users-id-bookmarks',
      },
      operationId: 'getUsersIdBookmarks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdBookmarksResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['bookmark.read', 'tweet.read', 'users.read'] }],
      summary: 'Bookmarks by User',
      tags: ['Bookmarks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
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
          pagination_token: Type.Optional(PaginationToken36Schema),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    describeRoute({
      description: "Adds a Tweet (ID in the body) to the requesting User's (in the path) bookmarks",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/bookmarks/api-reference/post-users-id-bookmarks',
      },
      operationId: 'postUsersIdBookmarks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BookmarkMutationResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['bookmark.write', 'tweet.read', 'users.read'] }],
      summary: 'Add Tweet to Bookmarks',
      tags: ['Bookmarks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(BookmarkAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    describeRoute({
      description: "Removes a Tweet from the requesting User's bookmarked Tweets.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/bookmarks/api-reference/delete-users-id-bookmarks-tweet_id',
      },
      operationId: 'usersIdBookmarksDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BookmarkMutationResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['bookmark.write', 'tweet.read', 'users.read'] }],
      summary: 'Remove a bookmarked Tweet',
      tags: ['Bookmarks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followed_lists',
    describeRoute({
      description: "Returns a User's followed Lists.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-follows/api-reference/get-users-id-followed_lists',
      },
      operationId: 'userFollowedLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdFollowedListsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: "Get User's Followed Lists",
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationTokenLongSchema),
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('owner_id'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['owner_id']],
            }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    describeRoute({
      description: 'Causes a User to follow a List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-follows/api-reference/post-users-id-followed-lists',
      },
      operationId: 'listUserFollow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFollowedResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Follow a List',
      tags: ['Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(ListFollowedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    describeRoute({
      description: 'Causes a User to unfollow a List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-follows/api-reference/delete-users-id-followed-lists-list_id',
      },
      operationId: 'listUserUnfollow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFollowedResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Unfollow a List',
      tags: ['Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    describeRoute({
      description: 'Returns a list of Users who are followers of the specified User ID.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/follows/api-reference/get-users-id-followers',
      },
      operationId: 'usersIdFollowers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdFollowersResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['follows.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Followers by User ID',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationToken32Schema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    describeRoute({
      description: 'Returns a list of Users that are being followed by the provided User ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/follows/api-reference/get-users-id-following',
      },
      operationId: 'usersIdFollowing',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdFollowingResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['follows.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Following by User ID',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationToken32Schema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    describeRoute({
      description:
        'Causes the User(in the path) to follow, or “request to follow” for protected Users, the target User. The User(in the path) must match the User context authorizing the request',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/follows/api-reference/post-users-source_user_id-following',
      },
      operationId: 'usersIdFollow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersFollowingCreateResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['follows.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Follow User',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(UsersFollowingCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    describeRoute({
      description: 'Returns a list of Tweets liked by the provided User ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/likes/api-reference/get-users-id-liked_tweets',
      },
      operationId: 'usersIdLikedTweets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdLikedTweetsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['like.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Returns Tweet objects liked by the provided User ID',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 5,
                  () => 'must be >= 5',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationToken36Schema),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    describeRoute({
      description:
        'Causes the User (in the path) to like the specified Tweet. The User in the path must match the User context authorizing the request.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/likes/api-reference/post-users-id-likes',
      },
      operationId: 'usersIdLike',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersLikesCreateResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['like.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Causes the User (in the path) to like the specified Tweet',
      tags: ['Tweets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(UsersLikesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    describeRoute({
      description:
        'Causes the User (in the path) to unlike the specified Tweet. The User must match the User context authorizing the request',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/likes/api-reference/delete-users-id-likes-tweet_id',
      },
      operationId: 'usersIdUnlike',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersLikesDeleteResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['like.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Causes the User (in the path) to unlike the specified Tweet',
      tags: ['Tweets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    describeRoute({
      description: "Get a User's List Memberships.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-members/api-reference/get-users-id-list_memberships',
      },
      operationId: 'getUserListMemberships',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdListMembershipsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: "Get a User's List Memberships",
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationTokenLongSchema),
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('owner_id'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['owner_id']],
            }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    describeRoute({
      description: 'Returns Tweet objects that mention username associated to the provided User ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/timelines/api-reference/get-users-id-mentions',
      },
      operationId: 'usersIdMentions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdMentionsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'User mention timeline by User ID',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since_id: Type.Optional(TweetIdSchema),
          until_id: Type.Optional(TweetIdSchema),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 5,
                  () => 'must be >= 5',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationToken36Schema),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    describeRoute({
      description: 'Returns a list of Users that are muted by the provided User ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/mutes/api-reference/get-users-muting',
      },
      operationId: 'usersIdMuting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdMutingResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['mute.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Returns User objects that are muted by the provided User ID',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationTokenLongSchema),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('pinned_tweet_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['pinned_tweet_id']],
            }),
          ),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    describeRoute({
      description:
        'Causes the User (in the path) to mute the target User. The User (in the path) must match the User context authorizing the request.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/mutes/api-reference/post-users-user_id-muting',
      },
      operationId: 'usersIdMute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MuteUserMutationResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['mute.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Mute User by User ID.',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(MuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    describeRoute({
      description: "Get a User's Owned Lists.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/list-lookup/api-reference/get-users-id-owned_lists',
      },
      operationId: 'listUserOwnedLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdOwnedListsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: "Get a User's Owned Lists.",
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          pagination_token: Type.Optional(PaginationTokenLongSchema),
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('owner_id'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['owner_id']],
            }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    describeRoute({
      description: "Get a User's Pinned Lists.",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/pinned-lists/api-reference/get-users-id-pinned_lists',
      },
      operationId: 'listUserPinnedLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdPinnedListsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: "Get a User's Pinned Lists",
      tags: ['Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'list.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('follower_count'),
                Type.Literal('id'),
                Type.Literal('member_count'),
                Type.Literal('name'),
                Type.Literal('owner_id'),
                Type.Literal('private'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a List object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(Type.Literal('owner_id'), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
              examples: [['owner_id']],
            }),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    describeRoute({
      description: 'Causes a User to pin a List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/pinned-lists/api-reference/post-users-id-pinned-lists',
      },
      operationId: 'listUserPin',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListPinnedResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Pin a List',
      tags: ['Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(ListPinnedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    describeRoute({
      description: 'Causes a User to remove a pinned List.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/lists/pinned-lists/api-reference/delete-users-id-pinned-lists-list_id',
      },
      operationId: 'listUserUnpin',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListUnpinResponseSchema)) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Unpin a List',
      tags: ['Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    describeRoute({
      description:
        'Causes the User (in the path) to retweet the specified Tweet. The User in the path must match the User context authorizing the request.',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/retweets/api-reference/post-users-id-retweets',
      },
      operationId: 'usersIdRetweets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersRetweetsCreateResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Causes the User (in the path) to retweet the specified Tweet.',
      tags: ['Tweets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator('json', toStandardSchemaV1(UsersRetweetsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    describeRoute({
      description:
        'Causes the User (in the path) to unretweet the specified Tweet. The User must match the User context authorizing the request',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/retweets/api-reference/delete-users-id-retweets-tweet_id',
      },
      operationId: 'usersIdUnretweets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersRetweetsDeleteResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Causes the User (in the path) to unretweet the specified Tweet',
      tags: ['Tweets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    describeRoute({
      description: "Returns Tweet objects that appears in the provided User ID's home timeline",
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/timelines/api-reference/get-users-id-reverse-chronological',
      },
      operationId: 'usersIdTimeline',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Get2UsersIdTimelinesReverseChronologicalResponseSchema),
              ),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'User home timeline by User ID',
      tags: ['Tweets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: UserIdMatchesAuthenticatedUserSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since_id: Type.Optional(TweetIdSchema),
          until_id: Type.Optional(TweetIdSchema),
          max_results: Type.Optional(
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
          pagination_token: Type.Optional(PaginationToken36Schema),
          exclude: Type.Optional(
            Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
              uniqueItems: true,
              examples: [['replies', 'retweets']],
            }),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    describeRoute({
      description: 'Returns a list of Tweets authored by the provided User ID',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/tweets/timelines/api-reference/get-users-id-tweets',
      },
      operationId: 'usersIdTweets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Get2UsersIdTweetsResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'User Tweets timeline by User ID',
      tags: ['Tweets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: UserIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since_id: Type.Optional(TweetIdSchema),
          until_id: Type.Optional(TweetIdSchema),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 5,
                  () => 'must be >= 5',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagination_token: Type.Optional(PaginationToken36Schema),
          exclude: Type.Optional(
            Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
              minItems: 1,
              uniqueItems: true,
              examples: [['replies', 'retweets']],
            }),
          ),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          end_time: Type.Optional(Type.String({ format: 'date-time' })),
          'tweet.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments'),
                Type.Literal('author_id'),
                Type.Literal('context_annotations'),
                Type.Literal('conversation_id'),
                Type.Literal('created_at'),
                Type.Literal('edit_controls'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('lang'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('possibly_sensitive'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('referenced_tweets'),
                Type.Literal('reply_settings'),
                Type.Literal('source'),
                Type.Literal('text'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Tweet object.',
                examples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          expansions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('attachments.media_keys'),
                Type.Literal('attachments.poll_ids'),
                Type.Literal('author_id'),
                Type.Literal('edit_history_tweet_ids'),
                Type.Literal('entities.mentions.username'),
                Type.Literal('geo.place_id'),
                Type.Literal('in_reply_to_user_id'),
                Type.Literal('referenced_tweets.id'),
                Type.Literal('referenced_tweets.id.author_id'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                examples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              },
            ),
          ),
          'media.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('alt_text'),
                Type.Literal('duration_ms'),
                Type.Literal('height'),
                Type.Literal('media_key'),
                Type.Literal('non_public_metrics'),
                Type.Literal('organic_metrics'),
                Type.Literal('preview_image_url'),
                Type.Literal('promoted_metrics'),
                Type.Literal('public_metrics'),
                Type.Literal('type'),
                Type.Literal('url'),
                Type.Literal('variants'),
                Type.Literal('width'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Media object.',
                examples: [
                  [
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ],
                ],
              },
            ),
          ),
          'poll.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('duration_minutes'),
                Type.Literal('end_datetime'),
                Type.Literal('id'),
                Type.Literal('options'),
                Type.Literal('voting_status'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Poll object.',
                examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
              },
            ),
          ),
          'user.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('entities'),
                Type.Literal('id'),
                Type.Literal('location'),
                Type.Literal('name'),
                Type.Literal('pinned_tweet_id'),
                Type.Literal('profile_image_url'),
                Type.Literal('protected'),
                Type.Literal('public_metrics'),
                Type.Literal('url'),
                Type.Literal('username'),
                Type.Literal('verified'),
                Type.Literal('verified_type'),
                Type.Literal('withheld'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a User object.',
                examples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              },
            ),
          ),
          'place.fields': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contained_within'),
                Type.Literal('country'),
                Type.Literal('country_code'),
                Type.Literal('full_name'),
                Type.Literal('geo'),
                Type.Literal('id'),
                Type.Literal('name'),
                Type.Literal('place_type'),
              ]),
              {
                minItems: 1,
                uniqueItems: true,
                description: 'The fields available for a Place object.',
                examples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    describeRoute({
      description:
        'Causes the source User to unblock the target User. The source User must match the User context authorizing the request',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/blocks/api-reference/delete-users-user_id-blocking',
      },
      operationId: 'usersIdUnblock',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockUserMutationResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['block.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Unblock User by User ID',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_user_id: UserIdMatchesAuthenticatedUserSchema,
          target_user_id: UserIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    describeRoute({
      description:
        'Causes the source User to unfollow the target User. The source User must match the User context authorizing the request',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/follows/api-reference/delete-users-source_id-following',
      },
      operationId: 'usersIdUnfollow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsersFollowingDeleteResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['follows.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Unfollow User',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_user_id: UserIdMatchesAuthenticatedUserSchema,
          target_user_id: UserIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    describeRoute({
      description:
        'Causes the source User to unmute the target User. The source User must match the User context authorizing the request',
      externalDocs: {
        url: 'https://developer.twitter.com/en/docs/twitter-api/users/mutes/api-reference/delete-users-user_id-muting',
      },
      operationId: 'usersIdUnmute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MuteUserMutationResponseSchema)),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) },
          },
          description: 'The request has failed.',
        },
      },
      security: [
        { OAuth2UserToken: ['mute.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
      summary: 'Unmute User by User ID',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_user_id: UserIdMatchesAuthenticatedUserSchema,
          target_user_id: UserIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
