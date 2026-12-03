import { t } from 'elysia'

export const ComplianceJobFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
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
    description: 'The fields available for a ComplianceJob object.',
  },
)

export const DmConversationFieldsParameterParamsSchema = t.Array(t.Literal('id'), {
  minItems: 1,
  uniqueItems: true,
  example: ['id'],
  description: 'The fields available for a DmConversation object.',
})

export const DmEventExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'], {
    default: undefined,
  }),
  {
    minItems: 1,
    uniqueItems: true,
    example: ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
    description:
      'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
  },
)

export const DmEventFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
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
    description: 'The fields available for a DmEvent object.',
  },
)

export const ListExpansionsParameterParamsSchema = t.Array(t.Literal('owner_id'), {
  minItems: 1,
  uniqueItems: true,
  example: ['owner_id'],
  description:
    'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
})

export const ListFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
      'created_at',
      'description',
      'follower_count',
      'id',
      'member_count',
      'name',
      'owner_id',
      'private',
    ],
    description: 'The fields available for a List object.',
  },
)

export const MediaFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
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
    description: 'The fields available for a Media object.',
  },
)

export const PlaceFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    ['contained_within', 'country', 'country_code', 'full_name', 'geo', 'id', 'name', 'place_type'],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
      'contained_within',
      'country',
      'country_code',
      'full_name',
      'geo',
      'id',
      'name',
      'place_type',
    ],
    description: 'The fields available for a Place object.',
  },
)

export const PollFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'], {
    default: undefined,
  }),
  {
    minItems: 1,
    uniqueItems: true,
    example: ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
    description: 'The fields available for a Poll object.',
  },
)

export const SearchCountFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['end', 'start', 'tweet_count'], { default: undefined }),
  {
    minItems: 1,
    uniqueItems: true,
    example: ['end', 'start', 'tweet_count'],
    description: 'The fields available for a SearchCount object.',
  },
)

export const SpaceExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'], {
    default: undefined,
  }),
  {
    minItems: 1,
    uniqueItems: true,
    example: ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
    description:
      'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
  },
)

export const SpaceFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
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
    description: 'The fields available for a Space object.',
  },
)

export const TopicFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['description', 'id', 'name'], { default: undefined }),
  {
    minItems: 1,
    uniqueItems: true,
    example: ['description', 'id', 'name'],
    description: 'The fields available for a Topic object.',
  },
)

export const TweetExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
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
    description:
      'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
  },
)

export const TweetFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
      'attachments',
      'author_id',
      'context_annotations',
      'conversation_id',
      'created_at',
      'edit_controls',
      'edit_history_tweet_ids',
      'entities',
      'geo',
      'id',
      'in_reply_to_user_id',
      'lang',
      'non_public_metrics',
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
    description: 'The fields available for a Tweet object.',
  },
)

export const UserExpansionsParameterParamsSchema = t.Array(t.Literal('pinned_tweet_id'), {
  minItems: 1,
  uniqueItems: true,
  example: ['pinned_tweet_id'],
  description:
    'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
})

export const UserFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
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
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    example: [
      'created_at',
      'description',
      'entities',
      'id',
      'location',
      'name',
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
    description: 'The fields available for a User object.',
  },
)
