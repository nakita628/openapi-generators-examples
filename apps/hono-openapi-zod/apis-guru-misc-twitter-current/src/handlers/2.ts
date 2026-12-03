import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(Get2ComplianceJobsResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        type: z.enum(['tweets', 'users']),
        status: z.enum(['created', 'in_progress', 'failed', 'complete']).exactOptional(),
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreateComplianceJobResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Create compliance job',
      tags: ['Compliance'],
    }),
    validator('json', CreateComplianceJobRequestSchema),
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
          content: { 'application/json': { schema: resolver(Get2ComplianceJobsIdResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Get Compliance Job',
      tags: ['Compliance'],
    }),
    validator('param', z.object({ id: JobIdSchema })),
    validator(
      'query',
      z.object({
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreateDmEventResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Create a new DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('json', CreateDmConversationRequestSchema),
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
              schema: resolver(Get2DmConversationsWithParticipantIdDmEventsResponseSchema),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Get DM Events for a DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('param', z.object({ participant_id: UserIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
          .exactOptional(),
        'dm_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'event_type',
                  'id',
                  'participant_ids',
                  'referenced_tweets',
                  'sender_id',
                  'text',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_tweets.id',
                  'sender_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
              ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
            ],
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreateDmEventResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Send a new message to a user',
      tags: ['Direct Messages'],
    }),
    validator('param', z.object({ participant_id: UserIdSchema })),
    validator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    describeRoute({
      description: 'Creates a new message for a DM Conversation specified by DM Conversation ID',
      operationId: 'dmConversationByIdEventIdCreate',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CreateDmEventResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Send a new message to a DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('param', z.object({ dm_conversation_id: z.string() })),
    validator('json', CreateMessageRequestSchema),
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
            'application/json': { schema: resolver(Get2DmConversationsIdDmEventsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Get DM Events for a DM Conversation',
      tags: ['Direct Messages'],
    }),
    validator('param', z.object({ id: DmConversationIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
          .exactOptional(),
        'dm_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'event_type',
                  'id',
                  'participant_ids',
                  'referenced_tweets',
                  'sender_id',
                  'text',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_tweets.id',
                  'sender_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
              ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
            ],
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2DmEventsResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
          .exactOptional(),
        'dm_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'event_type',
                  'id',
                  'participant_ids',
                  'referenced_tweets',
                  'sender_id',
                  'text',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_tweets.id',
                  'sender_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
              ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
            ],
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListCreateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('json', ListCreateRequestSchema),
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
          content: { 'application/json': { schema: resolver(Get2ListsIdResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema })),
    validator(
      'query',
      z.object({
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListUpdateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema })),
    validator('json', ListUpdateRequestSchema),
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
          content: { 'application/json': { schema: resolver(ListDeleteResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema })),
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
          content: { 'application/json': { schema: resolver(Get2ListsIdFollowersResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2ListsIdMembersResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListMutateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema })),
    validator('json', ListAddUserRequestSchema),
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
          content: { 'application/json': { schema: resolver(ListMutateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema, user_id: UserIdSchema })),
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
          content: { 'application/json': { schema: resolver(Get2ListsIdTweetsResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: ListIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
          content: { 'application/json': { schema: resolver(Get2SpacesResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .string()
                .regex(/^[a-zA-Z0-9]{1,13}$/)
                .meta({
                  description: 'The unique identifier of this Space.',
                  examples: ['1SLjjRYNejbKM'],
                }),
            )
            .min(1)
            .max(100),
        ),
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2SpacesByCreatorIdsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        user_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserIdSchema).min(1).max(100),
        ),
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2SpacesSearchResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        query: z
          .string()
          .min(1)
          .max(2048)
          .meta({ examples: ['crypto'] }),
        state: z.enum(['live', 'scheduled', 'all']).default('all').exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2SpacesIdResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,13}$/)
          .meta({
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2SpacesIdBuyersResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,13}$/)
          .meta({
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        pagination_token: PaginationToken32Schema.exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2SpacesIdTweetsResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,13}$/)
          .meta({
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .meta({ examples: [25] })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2TweetsResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TweetIdSchema).min(1).max(100),
        ),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TweetCreateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('json', TweetCreateRequestSchema),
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
            'application/json': { schema: resolver(TweetComplianceStreamResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(4),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2TweetsCountsAllResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['end', 'start', 'tweet_count']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a SearchCount object.',
            examples: [['end', 'start', 'tweet_count']],
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2TweetsCountsRecentResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['end', 'start', 'tweet_count']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a SearchCount object.',
            examples: [['end', 'start', 'tweet_count']],
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StreamingTweetResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(20),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TweetLabelStreamResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StreamingTweetResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2TweetsSample10StreamResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2TweetsSearchAllResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(500),
          )
          .default(10)
          .exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2TweetsSearchRecentResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(100),
          )
          .default(10)
          .exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(FilteredStreamingTweetResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(RulesLookupResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RuleIdSchema),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        pagination_token: z.string().length(16).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AddOrDeleteRulesResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ BearerToken: [] }],
      summary: 'Add/Delete rules',
      tags: ['Tweets'],
    }),
    validator('query', z.object({ dry_run: z.stringbool().exactOptional() })),
    validator('json', AddOrDeleteRulesRequestSchema),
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
          content: { 'application/json': { schema: resolver(Get2TweetsIdResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: TweetIdSchema })),
    validator(
      'query',
      z.object({
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TweetDeleteResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: TweetIdSchema })),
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
            'application/json': { schema: resolver(Get2TweetsIdLikingUsersResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: TweetIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2TweetsIdQuoteTweetsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: TweetIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(100),
          )
          .default(10)
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['replies', 'retweets']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ examples: [['replies', 'retweets']] })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2TweetsIdRetweetedByResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: TweetIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TweetHideResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ tweet_id: TweetIdSchema })),
    validator('json', TweetHideRequestSchema),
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
          content: { 'application/json': { schema: resolver(Get2UsersResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserIdSchema).min(1).max(100),
        ),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersByResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        usernames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(/^[A-Za-z0-9_]{1,15}$/)
                  .meta({ description: 'The Twitter handle (screen name) of this User.' }),
              )
              .min(1)
              .max(100),
          )
          .meta({ examples: ['TwitterDev,TwitterAPI'] }),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2UsersByUsernameUsernameResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ username: z.string().regex(/^[A-Za-z0-9_]{1,15}$/) })),
    validator(
      'query',
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UserComplianceStreamResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(4),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersMeResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdBlockingResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BlockUserMutationResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', BlockUserRequestSchema),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdBookmarksResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['bookmark.read', 'tweet.read', 'users.read'] }],
      summary: 'Bookmarks by User',
      tags: ['Bookmarks'],
    }),
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BookmarkMutationResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['bookmark.write', 'tweet.read', 'users.read'] }],
      summary: 'Add Tweet to Bookmarks',
      tags: ['Bookmarks'],
    }),
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', BookmarkAddRequestSchema),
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
          content: { 'application/json': { schema: resolver(BookmarkMutationResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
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
            'application/json': { schema: resolver(Get2UsersIdFollowedListsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListFollowedResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', ListFollowedRequestSchema),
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
          content: { 'application/json': { schema: resolver(ListFollowedResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdFollowersResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdFollowingResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UsersFollowingCreateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', UsersFollowingCreateRequestSchema),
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
            'application/json': { schema: resolver(Get2UsersIdLikedTweetsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(5).max(100),
          )
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UsersLikesCreateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', UsersLikesCreateRequestSchema),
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
          content: { 'application/json': { schema: resolver(UsersLikesDeleteResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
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
            'application/json': { schema: resolver(Get2UsersIdListMembershipsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdMentionsResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(5).max(100),
          )
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdMutingResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['mute.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'Returns User objects that are muted by the provided User ID',
      tags: ['Users'],
    }),
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('pinned_tweet_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MuteUserMutationResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', MuteUserRequestSchema),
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
            'application/json': { schema: resolver(Get2UsersIdOwnedListsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(Get2UsersIdPinnedListsResponseSchema) },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: "Get a User's Pinned Lists",
      tags: ['Lists'],
    }),
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator(
      'query',
      z.object({
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ListPinnedResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', ListPinnedRequestSchema),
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
          content: { 'application/json': { schema: resolver(ListUnpinResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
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
          content: { 'application/json': { schema: resolver(UsersRetweetsCreateResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator('json', UsersRetweetsCreateRequestSchema),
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
          content: { 'application/json': { schema: resolver(UsersRetweetsDeleteResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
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
              schema: resolver(Get2UsersIdTimelinesReverseChronologicalResponseSchema),
            },
          },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
          },
          description: 'The request has failed.',
        },
      },
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
      summary: 'User home timeline by User ID',
      tags: ['Tweets'],
    }),
    validator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    validator(
      'query',
      z.object({
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['replies', 'retweets']))
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ examples: [['replies', 'retweets']] })
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(Get2UsersIdTweetsResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
    validator('param', z.object({ id: UserIdSchema })),
    validator(
      'query',
      z.object({
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(5).max(100),
          )
          .exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['replies', 'retweets']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ examples: [['replies', 'retweets']] })
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.poll_ids',
                  'author_id',
                  'edit_history_tweet_ids',
                  'entities.mentions.username',
                  'geo.place_id',
                  'in_reply_to_user_id',
                  'referenced_tweets.id',
                  'referenced_tweets.id.author_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BlockUserMutationResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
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
          content: { 'application/json': { schema: resolver(UsersFollowingDeleteResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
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
          content: { 'application/json': { schema: resolver(MuteUserMutationResponseSchema) } },
          description: 'The request has succeeded.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/problem+json': { schema: resolver(ProblemSchema) },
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
      z.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
