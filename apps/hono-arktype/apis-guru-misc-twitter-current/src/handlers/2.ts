import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        type: "'tweets' | 'users'",
        'status?': "'created' | 'in_progress' | 'failed' | 'complete'",
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/compliance/jobs', sValidator('json', CreateComplianceJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/compliance/jobs/:id',
    sValidator('param', type({ id: JobIdSchema })),
    sValidator(
      'query',
      type({
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/dm_conversations', sValidator('json', CreateDmConversationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    sValidator('param', type({ participant_id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken32Schema,
        'event_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'dm_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    sValidator('param', type({ participant_id: UserIdSchema })),
    sValidator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    sValidator('param', type({ dm_conversation_id: 'string' })),
    sValidator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    sValidator('param', type({ id: DmConversationIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken32Schema,
        'event_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'dm_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken32Schema,
        'event_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'dm_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/lists', sValidator('json', ListCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator('json', ListUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/lists/:id', sValidator('param', type({ id: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id/followers',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationTokenLongSchema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationTokenLongSchema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator('json', ListAddUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    sValidator('param', type({ id: ListIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/spaces',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .and(/^[a-zA-Z0-9]{1,13}$/)
                .describe('The unique identifier of this Space.'),
            ).array(),
          ).and(type('1 <= unknown[] <= 100')),
        ),
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    sValidator(
      'query',
      type({
        user_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'state?': "'live' | 'scheduled' | 'all'",
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9]{1,13}$/)
          .describe('The unique identifier of this Space.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9]{1,13}$/)
          .describe('The unique identifier of this Space.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'pagination_token?': PaginationToken32Schema,
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9]{1,13}$/)
          .describe('The unique identifier of this Space.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TweetIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/tweets', sValidator('json', TweetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/compliance/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': TweetIdSchema,
        'until_id?': TweetIdSchema,
        'next_token?': PaginationToken36Schema,
        'pagination_token?': PaginationToken36Schema,
        'granularity?': "'minute' | 'hour' | 'day'",
        'search_count.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'end' | 'start' | 'tweet_count'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a SearchCount object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': TweetIdSchema,
        'until_id?': TweetIdSchema,
        'next_token?': PaginationToken36Schema,
        'pagination_token?': PaginationToken36Schema,
        'granularity?': "'minute' | 'hour' | 'day'",
        'search_count.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'end' | 'start' | 'tweet_count'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a SearchCount object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': TweetIdSchema,
        'until_id?': TweetIdSchema,
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 500',
          ),
        'next_token?': PaginationToken36Schema,
        'pagination_token?': PaginationToken36Schema,
        'sort_order?': "'recency' | 'relevancy'",
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': TweetIdSchema,
        'until_id?': TweetIdSchema,
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
          ),
        'next_token?': PaginationToken36Schema,
        'pagination_token?': PaginationToken36Schema,
        'sort_order?': "'recency' | 'relevancy'",
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RuleIdSchema).array(),
        ),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      type({
        'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AddOrDeleteRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    sValidator('param', type({ id: TweetIdSchema })),
    sValidator(
      'query',
      type({
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/tweets/:id', sValidator('param', type({ id: TweetIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/:id/liking_users',
    sValidator('param', type({ id: TweetIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    sValidator('param', type({ id: TweetIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'exclude?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'replies' | 'retweets'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    sValidator('param', type({ id: TweetIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    sValidator('param', type({ tweet_id: TweetIdSchema })),
    sValidator('json', TweetHideRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    sValidator(
      'query',
      type({
        usernames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .and(/^[A-Za-z0-9_]{1,15}$/)
                .describe('The Twitter handle (screen name) of this User.'),
            ).array(),
          ).and(type('1 <= unknown[] <= 100')),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    sValidator('param', type({ username: type('string').and(/^[A-Za-z0-9_]{1,15}$/) })),
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': PaginationToken32Schema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', BlockUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', BookmarkAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    sValidator(
      'param',
      type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followed_lists',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationTokenLongSchema,
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', ListFollowedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': PaginationToken32Schema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': PaginationToken32Schema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersFollowingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersLikesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    sValidator(
      'param',
      type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationTokenLongSchema,
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'since_id?': TweetIdSchema,
        'until_id?': TweetIdSchema,
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': PaginationTokenLongSchema,
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', MuteUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationTokenLongSchema,
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      type({
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', ListPinnedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator('json', UsersRetweetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    sValidator(
      'param',
      type({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    sValidator('param', type({ id: UserIdMatchesAuthenticatedUserSchema })),
    sValidator(
      'query',
      type({
        'since_id?': TweetIdSchema,
        'until_id?': TweetIdSchema,
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'exclude?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'replies' | 'retweets'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'since_id?': TweetIdSchema,
        'until_id?': TweetIdSchema,
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
          ),
        'pagination_token?': PaginationToken36Schema,
        'exclude?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'replies' | 'retweets'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
        'expansions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    sValidator(
      'param',
      type({ source_user_id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    sValidator(
      'param',
      type({ source_user_id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    sValidator(
      'param',
      type({ source_user_id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
