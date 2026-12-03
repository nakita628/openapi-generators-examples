import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddOrDeleteRulesRequestSchema,
  BlockUserRequestSchema,
  BookmarkAddRequestSchema,
  CreateComplianceJobRequestSchema,
  CreateDmConversationRequestSchema,
  CreateMessageRequestSchema,
  DmConversationIdSchema,
  JobIdSchema,
  ListAddUserRequestSchema,
  ListCreateRequestSchema,
  ListFollowedRequestSchema,
  ListIdSchema,
  ListPinnedRequestSchema,
  ListUpdateRequestSchema,
  MuteUserRequestSchema,
  PaginationToken32Schema,
  PaginationToken36Schema,
  PaginationTokenLongSchema,
  RuleIdSchema,
  TweetCreateRequestSchema,
  TweetHideRequestSchema,
  TweetIdSchema,
  UserIdSchema,
  UserIdMatchesAuthenticatedUserSchema,
  UsersFollowingCreateRequestSchema,
  UsersLikesCreateRequestSchema,
  UsersRetweetsCreateRequestSchema,
} from '../components'

export const _2Handler = new Hono()
  .get(
    '/2/compliance/jobs',
    sValidator(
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
  .post('/2/compliance/jobs', sValidator('json', CreateComplianceJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/compliance/jobs/:id',
    sValidator('param', z.object({ id: JobIdSchema })),
    sValidator(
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
  .post('/2/dm_conversations', sValidator('json', CreateDmConversationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    sValidator('param', z.object({ participant_id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ participant_id: UserIdSchema })),
    sValidator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    sValidator('param', z.object({ dm_conversation_id: z.string() })),
    sValidator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    sValidator('param', z.object({ id: DmConversationIdSchema })),
    sValidator(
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
    sValidator(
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
  .post('/2/lists', sValidator('json', ListCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator('json', ListUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/lists/:id', sValidator('param', z.object({ id: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id/followers',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator('json', ListAddUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    sValidator('param', z.object({ id: ListIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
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
  .get('/2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/spaces',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .post('/2/tweets', sValidator('json', TweetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/compliance/stream',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ dry_run: z.stringbool().exactOptional() })),
    sValidator('json', AddOrDeleteRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    sValidator('param', z.object({ id: TweetIdSchema })),
    sValidator(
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
  .delete('/2/tweets/:id', sValidator('param', z.object({ id: TweetIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/:id/liking_users',
    sValidator('param', z.object({ id: TweetIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TweetIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TweetIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ tweet_id: TweetIdSchema })),
    sValidator('json', TweetHideRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ username: z.string().regex(/^[A-Za-z0-9_]{1,15}$/) })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', BlockUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', BookmarkAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    sValidator(
      'param',
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followed_lists',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', ListFollowedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    sValidator(
      'param',
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersFollowingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersLikesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    sValidator(
      'param',
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', MuteUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', ListPinnedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    sValidator(
      'param',
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersRetweetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    sValidator(
      'param',
      z.object({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    sValidator('param', z.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
