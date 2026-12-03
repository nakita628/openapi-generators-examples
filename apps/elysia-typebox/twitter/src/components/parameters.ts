import { t } from 'elysia'

export const AnalyticsFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'app_install_attempts',
      'app_opens',
      'bookmarks',
      'detail_expands',
      'email_tweet',
      'engagements',
      'follows',
      'hashtag_clicks',
      'id',
      'impressions',
      'likes',
      'media_views',
      'permalink_clicks',
      'quote_tweets',
      'replies',
      'retweets',
      'shares',
      'timestamp',
      'timestamped_metrics',
      'unfollows',
      'unlikes',
      'url_clicks',
      'user_profile_clicks',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Analytics object.' },
)

export const BroadcastChatMessageExpansionsParameterParamsSchema = t.Array(t.Literal('author_id'), {
  minItems: 1,
  uniqueItems: true,
})

export const BroadcastChatMessageFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'author_name',
      'author_username',
      'broadcast_id',
      'created_at_ms',
      'id',
      'relay_source',
      'relay_user',
      'reply_to',
      'text',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a BroadcastChatMessage object.',
  },
)

export const BroadcastChatMuteExpansionsParameterParamsSchema = t.Array(t.Literal('user_id'), {
  minItems: 1,
  uniqueItems: true,
})

export const BroadcastChatMuteFieldsParameterParamsSchema = t.Array(t.Literal('end_at_ms'), {
  minItems: 1,
  uniqueItems: true,
  description: 'The fields available for a BroadcastChatMute object.',
})

export const BroadcastFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'available_for_replay',
      'broadcast_id',
      'chat_option',
      'created_at_ms',
      'end_ms',
      'height',
      'id',
      'image_url',
      'image_url_medium',
      'image_url_small',
      'is_high_latency',
      'language',
      'live_category_id',
      'media_key',
      'scheduled_end_ms',
      'scheduled_start_ms',
      'share_url',
      'source_id',
      'start_ms',
      'state',
      'title',
      'total_watched',
      'total_watching',
      'tweet_id',
      'twitter_user_id',
      'updated_at_ms',
      'width',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Broadcast object.' },
)

export const CallExpansionsParameterParamsSchema = t.Array(t.Literal('host_id'), {
  minItems: 1,
  uniqueItems: true,
})

export const CallFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'conversation_id',
      'created_at',
      'id',
      'join_policy',
      'join_url',
      'participant_count',
      'title',
      'viewer_may_join',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Call object.' },
)

export const ChatConversationExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(['admin_ids', 'member_ids', 'participant_ids'], { default: undefined }),
  { minItems: 1, uniqueItems: true },
)

export const ChatConversationFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'admin_settings',
      'created_at',
      'group_avatar_url',
      'group_description',
      'group_description_key_version',
      'group_name',
      'id',
      'invite',
      'is_archived',
      'is_muted',
      'last_read_event_id',
      'message_ttl_ms',
      'newest_event_id',
      'pending_member_ids',
      'screen_capture_blocking_enabled',
      'screen_capture_detection_enabled',
      'type',
      'unread',
      'updated_at',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a ChatConversation object.',
  },
)

export const ChatGroupInviteFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'conversation_id',
      'expires_at',
      'group_avatar_url',
      'group_name',
      'invite_url',
      'join_state',
      'member_count',
      'token',
      'welcome_message',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a ChatGroupInvite object.',
  },
)

export const ChatMessageEventFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'conversation_id',
      'conversation_key_version',
      'conversation_token',
      'created_at',
      'encoded_event',
      'id',
      'is_trusted',
      'message_event_signature',
      'previous_id',
      'sender_id',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a ChatMessageEvent object.',
  },
)

export const ChatMessageRequestDetailFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'conversation_id',
      'conversation_key_events',
      'has_more_events',
      'message_events',
      'message_request_state',
      'participant_id',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a ChatMessageRequestDetail object.',
  },
)

export const ChatMessageRequestFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'conversation_id',
      'conversation_key_events',
      'encoded_message_create_event',
      'has_more_events',
      'message_events',
      'sender_id',
      'sender_recently_modified_profile',
      'social_proof_user_ids',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a ChatMessageRequest object.',
  },
)

export const ChatPinnedMessageFieldsParameterParamsSchema = t.Array(t.Literal('encoded_event'), {
  minItems: 1,
  uniqueItems: true,
  description: 'The fields available for a ChatPinnedMessage object.',
})

export const ChatSettingsFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'allow_dms_from',
      'always_allow_dms_from_subscribers',
      'av_settings',
      'dm_quality_filter',
      'dm_receipt_settings',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a ChatSettings object.',
  },
)

export const CommunityFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    ['access', 'created_at', 'description', 'id', 'join_policy', 'member_count', 'name'],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Community object.' },
)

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
    description: 'The fields available for a ComplianceJob object.',
  },
)

export const ConnectionFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    ['client_ip', 'connected_at', 'disconnect_reason', 'disconnected_at', 'endpoint_name', 'id'],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Connection object.' },
)

export const DmEventExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'attachments.media_keys',
      'attachments.media_keys',
      'participant_ids',
      'referenced_posts',
      'sender_id',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true },
)

export const DmEventFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    ['attachments', 'created_at', 'dm_conversation_id', 'entities', 'event_type', 'id', 'text'],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a DmEvent object.' },
)

export const ListExpansionsParameterParamsSchema = t.Array(t.Literal('owner_id'), {
  minItems: 1,
  uniqueItems: true,
})

export const ListFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    ['created_at', 'description', 'follower_count', 'id', 'member_count', 'name', 'private'],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a List object.' },
)

export const MediaAnalyticsFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'cta_url_clicks',
      'cta_watch_clicks',
      'media_key',
      'play_from_tap',
      'playback25',
      'playback50',
      'playback75',
      'playback_complete',
      'playback_start',
      'timestamp',
      'timestamped_metrics',
      'video_views',
      'watch_time_ms',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a MediaAnalytics object.',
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
      'revenue',
      'type',
      'url',
      'variants',
      'width',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Media object.' },
)

export const NewsFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'category',
      'cluster_posts_results',
      'contexts',
      'contexts',
      'contexts',
      'contexts',
      'disclaimer',
      'hook',
      'id',
      'keywords',
      'name',
      'summary',
      'updated_at',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a News object.' },
)

export const NoteFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['id', 'info', 'scoring_status', 'status', 'test_result'], { default: undefined }),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Note object.' },
)

export const PersonalizedTrendFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['category', 'post_count', 'trend_name', 'trending_since'], { default: undefined }),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a PersonalizedTrend object.',
  },
)

export const PlaceFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    ['contained_within', 'country', 'country_code', 'full_name', 'geo', 'id', 'name', 'place_type'],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Place object.' },
)

export const PollFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'], {
    default: undefined,
  }),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Poll object.' },
)

export const PostExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'article.cover_media',
      'article.media_entities',
      'attachments.media_keys',
      'attachments.media_source_tweet',
      'attachments.poll_ids',
      'author_id',
      'edit_history_post_ids',
      'entities.mentions.username',
      'geo.place_id',
      'in_reply_to_user_id',
      'referenced_posts',
      'username',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true },
)

export const PostFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'article',
      'article_title',
      'attachments',
      'card_uri',
      'community_id',
      'context_annotations',
      'conversation_id',
      'created_at',
      'display_text_range',
      'edit_controls',
      'entities',
      'geo',
      'id',
      'lang',
      'matched_media_notes',
      'media_metadata',
      'non_public_metrics',
      'note_post',
      'note_request_suggestions',
      'organic_metrics',
      'paid_partnership',
      'possibly_sensitive',
      'promoted_metrics',
      'public_metrics',
      'reply_settings',
      'scopes',
      'source',
      'suggested_source_links',
      'suggested_source_links_with_counts',
      'text',
      'withheld',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Post object.' },
)

export const PublicKeyFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'identity_public_key_signature',
      'juicebox_config',
      'public_key',
      'public_key_version',
      'signing_public_key',
      'user_id',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a PublicKey object.' },
)

export const RulesCountFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'all_project_client_apps',
      'cap_per_client_app',
      'cap_per_project',
      'client_app_rules_count',
      'project_rules_count',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a RulesCount object.' },
)

export const ScheduledCallExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(['call_id', 'invitees', 'organizer_id'], { default: undefined }),
  { minItems: 1, uniqueItems: true },
)

export const ScheduledCallFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'calendar',
      'call_id',
      'description',
      'end_time',
      'id',
      'join_url',
      'occurrence_start_time',
      'recurrence',
      'start_time',
      'status',
      'time_zone',
      'title',
    ],
    { default: undefined },
  ),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a ScheduledCall object.',
  },
)

export const SpaceExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'], {
    default: undefined,
  }),
  { minItems: 1, uniqueItems: true },
)

export const SpaceFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'created_at',
      'ended_at',
      'id',
      'is_ticketed',
      'lang',
      'participant_count',
      'scheduled_start',
      'started_at',
      'state',
      'subscriber_count',
      'title',
      'updated_at',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Space object.' },
)

export const TopicFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['description', 'id', 'name'], { default: undefined }),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Topic object.' },
)

export const TrendFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['trend_name', 'tweet_count'], { default: undefined }),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Trend object.' },
)

export const TrendLocationFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid'], {
    default: undefined,
  }),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a TrendLocation object.',
  },
)

export const UsageFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'cap_reset_day',
      'daily_client_app_usage',
      'daily_project_usage',
      'project_cap',
      'project_id',
      'project_usage',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a Usage object.' },
)

export const UserExpansionsParameterParamsSchema = t.Array(
  t.UnionEnum(['affiliation', 'most_recent_post_id', 'pinned_post_id'], { default: undefined }),
  { minItems: 1, uniqueItems: true },
)

export const UserFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(
    [
      'active_follower_count',
      'confirmed_email',
      'connection_status',
      'created_at',
      'description',
      'entities',
      'id',
      'is_identity_verified',
      'location',
      'name',
      'org_only',
      'parody',
      'profile_banner_url',
      'profile_image_url',
      'protected',
      'public_metrics',
      'receives_your_chat',
      'receives_your_dm',
      'subscriber_count',
      'subscribes_to_you',
      'subscription',
      'subscription_type',
      'url',
      'username',
      'verified',
      'verified_followers_count',
      'verified_type',
      'withheld',
    ],
    { default: undefined },
  ),
  { minItems: 1, uniqueItems: true, description: 'The fields available for a User object.' },
)

export const WebhookConfigFieldsParameterParamsSchema = t.Array(
  t.UnionEnum(['created_at', 'id', 'url', 'valid'], { default: undefined }),
  {
    minItems: 1,
    uniqueItems: true,
    description: 'The fields available for a WebhookConfig object.',
  },
)
