import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        type: v.picklist(['tweets', 'users']),
        status: v.optional(v.picklist(['created', 'in_progress', 'failed', 'complete'])),
        'compliance_job.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/compliance/jobs', sValidator('json', CreateComplianceJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/compliance/jobs/:id',
    sValidator('param', v.object({ id: JobIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'compliance_job.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/dm_conversations', sValidator('json', CreateDmConversationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    sValidator('param', v.object({ participant_id: UserIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationToken32Schema),
        event_types: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
          ),
          v.metadata({ examples: [['MessageCreate', 'ParticipantsLeave']] }),
        ),
        'dm_event.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a DmEvent object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_tweets.id',
                  'sender_id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
              examples: [
                ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
              ],
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    sValidator('param', v.object({ participant_id: UserIdSchema })),
    sValidator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    sValidator('param', v.object({ dm_conversation_id: v.string() })),
    sValidator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    sValidator('param', v.object({ id: DmConversationIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationToken32Schema),
        event_types: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
          ),
          v.metadata({ examples: [['MessageCreate', 'ParticipantsLeave']] }),
        ),
        'dm_event.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a DmEvent object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_tweets.id',
                  'sender_id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
              examples: [
                ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
              ],
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationToken32Schema),
        event_types: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
          ),
          v.metadata({ examples: [['MessageCreate', 'ParticipantsLeave']] }),
        ),
        'dm_event.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a DmEvent object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_tweets.id',
                  'sender_id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
              examples: [
                ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
              ],
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/lists', sValidator('json', ListCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id',
    sValidator('param', v.object({ id: ListIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'list.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('owner_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['owner_id']] }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    sValidator('param', v.object({ id: ListIdSchema })),
    sValidator('json', ListUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/lists/:id', sValidator('param', v.object({ id: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id/followers',
    sValidator('param', v.object({ id: ListIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationTokenLongSchema),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    sValidator('param', v.object({ id: ListIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationTokenLongSchema),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    sValidator('param', v.object({ id: ListIdSchema })),
    sValidator('json', ListAddUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    sValidator('param', v.object({ id: ListIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    sValidator('param', v.object({ id: ListIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationToken36Schema),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/spaces',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
              v.description('The unique identifier of this Space.'),
              v.metadata({ examples: ['1SLjjRYNejbKM'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
        'space.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'creator_id',
                  'host_ids',
                  'invited_user_ids',
                  'speaker_ids',
                  'topic_ids',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
              examples: [
                ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
              ],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'topic.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
            v.metadata({ examples: [['description', 'id', 'name']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    sValidator(
      'query',
      v.object({
        user_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        'space.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'creator_id',
                  'host_ids',
                  'invited_user_ids',
                  'speaker_ids',
                  'topic_ids',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
              examples: [
                ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
              ],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'topic.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
            v.metadata({ examples: [['description', 'id', 'name']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    sValidator(
      'query',
      v.object({
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.metadata({ examples: ['crypto'] }),
        ),
        state: v.optional(v.picklist(['live', 'scheduled', 'all']), 'all'),
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        'space.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'creator_id',
                  'host_ids',
                  'invited_user_ids',
                  'speaker_ids',
                  'topic_ids',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
              examples: [
                ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
              ],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'topic.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
            v.metadata({ examples: [['description', 'id', 'name']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
          v.description('The unique identifier of this Space.'),
          v.metadata({ examples: ['1SLjjRYNejbKM'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'space.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'creator_id',
                  'host_ids',
                  'invited_user_ids',
                  'speaker_ids',
                  'topic_ids',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
              examples: [
                ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
              ],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'topic.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
            v.metadata({ examples: [['description', 'id', 'name']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
          v.description('The unique identifier of this Space.'),
          v.metadata({ examples: ['1SLjjRYNejbKM'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pagination_token: v.optional(PaginationToken32Schema),
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
          v.description('The unique identifier of this Space.'),
          v.metadata({ examples: ['1SLjjRYNejbKM'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ examples: [25], default: 100 }),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TweetIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/tweets', sValidator('json', TweetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/compliance/stream',
    sValidator(
      'query',
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(4),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    sValidator(
      'query',
      v.object({
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(TweetIdSchema),
        until_id: v.optional(TweetIdSchema),
        next_token: v.optional(PaginationToken36Schema),
        pagination_token: v.optional(PaginationToken36Schema),
        granularity: v.optional(v.picklist(['minute', 'hour', 'day']), 'hour'),
        'search_count.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['end', 'start', 'tweet_count'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a SearchCount object.'),
            v.metadata({ examples: [['end', 'start', 'tweet_count']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    sValidator(
      'query',
      v.object({
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(TweetIdSchema),
        until_id: v.optional(TweetIdSchema),
        next_token: v.optional(PaginationToken36Schema),
        pagination_token: v.optional(PaginationToken36Schema),
        granularity: v.optional(v.picklist(['minute', 'hour', 'day']), 'hour'),
        'search_count.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['end', 'start', 'tweet_count'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a SearchCount object.'),
            v.metadata({ examples: [['end', 'start', 'tweet_count']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    sValidator(
      'query',
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    sValidator(
      'query',
      v.partial(
        v.object({
          backfill_minutes: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    sValidator(
      'query',
      v.partial(
        v.object({
          backfill_minutes: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    sValidator(
      'query',
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    sValidator(
      'query',
      v.object({
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(TweetIdSchema),
        until_id: v.optional(TweetIdSchema),
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(10),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        next_token: v.optional(PaginationToken36Schema),
        pagination_token: v.optional(PaginationToken36Schema),
        sort_order: v.optional(v.picklist(['recency', 'relevancy'])),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    sValidator(
      'query',
      v.object({
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(TweetIdSchema),
        until_id: v.optional(TweetIdSchema),
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(10),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        next_token: v.optional(PaginationToken36Schema),
        pagination_token: v.optional(PaginationToken36Schema),
        sort_order: v.optional(v.picklist(['recency', 'relevancy'])),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    sValidator(
      'query',
      v.partial(
        v.object({
          backfill_minutes: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RuleIdSchema),
          ),
        ),
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.codePoints(16))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          dry_run: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', AddOrDeleteRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    sValidator('param', v.object({ id: TweetIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/tweets/:id', sValidator('param', v.object({ id: TweetIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/:id/liking_users',
    sValidator('param', v.object({ id: TweetIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationToken36Schema),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    sValidator('param', v.object({ id: TweetIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(10),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        pagination_token: v.optional(PaginationToken36Schema),
        exclude: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['replies', 'retweets'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.metadata({ examples: [['replies', 'retweets']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    sValidator('param', v.object({ id: TweetIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationToken36Schema),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    sValidator('param', v.object({ tweet_id: TweetIdSchema })),
    sValidator('json', TweetHideRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    sValidator(
      'query',
      v.object({
        usernames: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,15}$/)),
                v.description('The Twitter handle (screen name) of this User.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.metadata({ examples: ['TwitterDev,TwitterAPI'] }),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,15}$/)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    sValidator(
      'query',
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(4),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    sValidator(
      'query',
      v.partial(
        v.object({
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          pagination_token: PaginationToken32Schema,
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', BlockUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          pagination_token: PaginationToken36Schema,
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', BookmarkAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    sValidator(
      'param',
      v.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followed_lists',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationTokenLongSchema),
        'list.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('owner_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['owner_id']] }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', ListFollowedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    sValidator(
      'param',
      v.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          pagination_token: PaginationToken32Schema,
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          pagination_token: PaginationToken32Schema,
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersFollowingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(5),
            v.maxValue(100),
          ),
          pagination_token: PaginationToken36Schema,
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersLikesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    sValidator(
      'param',
      v.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationTokenLongSchema),
        'list.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('owner_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['owner_id']] }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since_id: TweetIdSchema,
          until_id: TweetIdSchema,
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(5),
            v.maxValue(100),
          ),
          pagination_token: PaginationToken36Schema,
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationTokenLongSchema),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('pinned_tweet_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['pinned_tweet_id']] }),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', MuteUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.object({
        max_results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pagination_token: v.optional(PaginationTokenLongSchema),
        'list.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
            v.metadata({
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
            }),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('owner_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['owner_id']] }),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'list.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'owner_id',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('owner_id')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({ examples: [['owner_id']] }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', ListPinnedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    sValidator(
      'param',
      v.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersRetweetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    sValidator(
      'param',
      v.object({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    sValidator('param', v.object({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since_id: TweetIdSchema,
          until_id: TweetIdSchema,
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          pagination_token: PaginationToken36Schema,
          exclude: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['replies', 'retweets'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.metadata({ examples: [['replies', 'retweets']] }),
          ),
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    sValidator('param', v.object({ id: UserIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since_id: TweetIdSchema,
          until_id: TweetIdSchema,
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(5),
            v.maxValue(100),
          ),
          pagination_token: PaginationToken36Schema,
          exclude: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['replies', 'retweets'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.metadata({ examples: [['replies', 'retweets']] }),
          ),
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'tweet.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Tweet object.'),
            v.metadata({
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
            }),
          ),
          expansions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            ),
            v.metadata({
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
            }),
          ),
          'media.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
            v.metadata({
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
            }),
          ),
          'poll.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
            v.metadata({
              examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
            }),
          ),
          'user.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
            v.metadata({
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
            }),
          ),
          'place.fields': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    sValidator(
      'param',
      v.object({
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
      v.object({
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
      v.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
