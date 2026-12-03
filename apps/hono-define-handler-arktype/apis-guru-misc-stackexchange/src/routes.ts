import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessTokensSchema = type(
  type({
    'access_token?': 'string',
    'account_id?': 'number.integer',
    'expires_on_date?': 'number.integer',
    'scope?': 'unknown[]',
  }),
).array()

export type AccessTokens = typeof AccessTokensSchema.infer

export const AccountMergeSchema = type(
  type({
    'merge_date?': 'number.integer',
    'new_account_id?': 'number.integer',
    'old_account_id?': 'number.integer',
  }),
).array()

export type AccountMerge = typeof AccountMergeSchema.infer

export const AnswersSchema = type(
  type({
    'accepted?': 'boolean',
    'answer_id?': 'number.integer',
    'awarded_bounty_amount?': 'number.integer',
    'awarded_bounty_users?': 'unknown[]',
    'body?': 'string',
    'body_markdown?': 'string',
    'can_flag?': 'boolean',
    'comment_count?': 'number.integer',
    'comments?': 'unknown[]',
    'community_owned_date?': 'number.integer',
    'creation_date?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'downvoted?': 'boolean',
    'is_accepted?': 'boolean',
    'last_activity_date?': 'number.integer',
    'last_edit_date?': 'number.integer',
    'last_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'link?': 'string',
    'locked_date?': 'number.integer',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'question_id?': 'number.integer',
    'score?': 'number.integer',
    'share_link?': 'string',
    'tags?': 'unknown[]',
    'title?': 'string',
    'up_vote_count?': 'number.integer',
    'upvoted?': 'boolean',
  }),
).array()

export type Answers = typeof AnswersSchema.infer

export const BadgesSchema = type(
  type({
    'award_count?': 'number.integer',
    'badge_id?': 'number.integer',
    'badge_type?': 'string',
    'description?': 'string',
    'link?': 'string',
    'name?': 'string',
    'rank?': 'string',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type Badges = typeof BadgesSchema.infer

export const CommentsSchema = type(
  type({
    'body?': 'string',
    'body_markdown?': 'string',
    'can_flag?': 'boolean',
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'edited?': 'boolean',
    'link?': 'string',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'reply_to_user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'score?': 'number.integer',
    'upvoted?': 'boolean',
  }),
).array()

export type Comments = typeof CommentsSchema.infer

export const CreatedCommentSchema = type({
  'body?': 'string',
  'body_markdown?': 'string',
  'can_flag?': 'boolean',
  'comment_id?': 'number.integer',
  'creation_date?': 'number.integer',
  'edited?': 'boolean',
  'link?': 'string',
  'owner?': type({
    'accept_rate?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'display_name?': 'string',
    'link?': 'string',
    'profile_image?': 'string',
    'reputation?': 'number.integer',
    'user_id?': 'number.integer',
    'user_type?': 'string',
  }),
  'post_id?': 'number.integer',
  'post_type?': 'string',
  'reply_to_user?': type({
    'accept_rate?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'display_name?': 'string',
    'link?': 'string',
    'profile_image?': 'string',
    'reputation?': 'number.integer',
    'user_id?': 'number.integer',
    'user_type?': 'string',
  }),
  'score?': 'number.integer',
  'upvoted?': 'boolean',
})

export type CreatedComment = typeof CreatedCommentSchema.infer

export const ErrorSchema = type({
  'error_id?': 'number',
  'error_message?': 'string',
  'error_name?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const ErrorsSchema = type(
  type({ 'description?': 'string', 'error_id?': 'number.integer', 'error_name?': 'string' }),
).array()

export type Errors = typeof ErrorsSchema.infer

export const EventsSchema = type(
  type({
    'creation_date?': 'number.integer',
    'event_type?': 'string',
    'excerpt?': 'string',
    'link?': 'string',
    'the id of the object (answer, comment, question, or user) the event describes?':
      'number.integer',
  }),
).array()

export type Events = typeof EventsSchema.infer

export const FiltersSchema = type(
  type({ 'filter?': 'string', 'filter_type?': 'string', 'included_fields?': 'unknown[]' }),
).array()

export type Filters = typeof FiltersSchema.infer

export const InboxItemsSchema = type(
  type({
    'answer_id?': 'number.integer',
    'body?': 'string',
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'is_unread?': 'boolean',
    'item_type?': 'string',
    'link?': 'string',
    'question_id?': 'number.integer',
    'site?': type({
      'aliases?': 'unknown[]',
      'api_site_parameter?': 'string',
      'audience?': 'string',
      'closed_beta_date?': 'number.integer',
      'favicon_url?': 'string',
      'high_resolution_icon_url?': 'string',
      'icon_url?': 'string',
      'launch_date?': 'number.integer',
      'logo_url?': 'string',
      'markdown_extensions?': 'unknown[]',
      'name?': 'string',
      'open_beta_date?': 'number.integer',
      'related_sites?': 'unknown[]',
      'site_state?': 'string',
      'site_type?': 'string',
      'site_url?': 'string',
      'styling?': type({
        'link_color?': 'string',
        'tag_background_color?': 'string',
        'tag_foreground_color?': 'string',
      }),
      'twitter_account?': 'string',
    }),
    'title?': 'string',
  }),
).array()

export type InboxItems = typeof InboxItemsSchema.infer

export const InfoObjectSchema = type({
  'answers_per_minute?': 'number',
  'api_revision?': 'string',
  'badges_per_minute?': 'number',
  'new_active_users?': 'number.integer',
  'questions_per_minute?': 'number',
  'site?': type({
    'aliases?': 'unknown[]',
    'api_site_parameter?': 'string',
    'audience?': 'string',
    'closed_beta_date?': 'number.integer',
    'favicon_url?': 'string',
    'high_resolution_icon_url?': 'string',
    'icon_url?': 'string',
    'launch_date?': 'number.integer',
    'logo_url?': 'string',
    'markdown_extensions?': 'unknown[]',
    'name?': 'string',
    'open_beta_date?': 'number.integer',
    'related_sites?': 'unknown[]',
    'site_state?': 'string',
    'site_type?': 'string',
    'site_url?': 'string',
    'styling?': type({
      'link_color?': 'string',
      'tag_background_color?': 'string',
      'tag_foreground_color?': 'string',
    }),
    'twitter_account?': 'string',
  }),
  'total_accepted?': 'number.integer',
  'total_answers?': 'number.integer',
  'total_badges?': 'number.integer',
  'total_comments?': 'number.integer',
  'total_questions?': 'number.integer',
  'total_unanswered?': 'number.integer',
  'total_users?': 'number.integer',
  'total_votes?': 'number.integer',
})

export type InfoObject = typeof InfoObjectSchema.infer

export const NetworkUsersSchema = type(
  type({
    'account_id?': 'number.integer',
    'answer_count?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'creation_date?': 'number.integer',
    'last_access_date?': 'number.integer',
    'question_count?': 'number.integer',
    'reputation?': 'number.integer',
    'site_name?': 'string',
    'site_url?': 'string',
    'top_answers?': 'unknown[]',
    'top_questions?': 'unknown[]',
    'user_id?': 'number.integer',
    'user_type?': 'string',
  }),
).array()

export type NetworkUsers = typeof NetworkUsersSchema.infer

export const NotificationsSchema = type(
  type({
    'body?': 'string',
    'creation_date?': 'number.integer',
    'is_unread?': 'boolean',
    'notification_type?': 'string',
    'post_id?': 'number.integer',
    'site?': type({
      'aliases?': 'unknown[]',
      'api_site_parameter?': 'string',
      'audience?': 'string',
      'closed_beta_date?': 'number.integer',
      'favicon_url?': 'string',
      'high_resolution_icon_url?': 'string',
      'icon_url?': 'string',
      'launch_date?': 'number.integer',
      'logo_url?': 'string',
      'markdown_extensions?': 'unknown[]',
      'name?': 'string',
      'open_beta_date?': 'number.integer',
      'related_sites?': 'unknown[]',
      'site_state?': 'string',
      'site_type?': 'string',
      'site_url?': 'string',
      'styling?': type({
        'link_color?': 'string',
        'tag_background_color?': 'string',
        'tag_foreground_color?': 'string',
      }),
      'twitter_account?': 'string',
    }),
  }),
).array()

export type Notifications = typeof NotificationsSchema.infer

export const PostsSchema = type(
  type({
    'body?': 'string',
    'body_markdown?': 'string',
    'comment_count?': 'number.integer',
    'comments?': 'unknown[]',
    'creation_date?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'downvoted?': 'boolean',
    'last_activity_date?': 'number.integer',
    'last_edit_date?': 'number.integer',
    'last_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'link?': 'string',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'score?': 'number.integer',
    'share_link?': 'string',
    'title?': 'string',
    'up_vote_count?': 'number.integer',
    'upvoted?': 'boolean',
  }),
).array()

export type Posts = typeof PostsSchema.infer

export const PrivilegesSchema = type(
  type({
    'description?': 'string',
    'reputation?': 'number.integer',
    'short_description?': 'string',
  }),
).array()

export type Privileges = typeof PrivilegesSchema.infer

export const QuestionTimelineEventsSchema = type(
  type({
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'post_id?': 'number.integer',
    'question_id?': 'number.integer',
    'revision_guid?': 'string',
    'timeline_type?': 'string',
    'up_vote_count?': 'number.integer',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type QuestionTimelineEvents = typeof QuestionTimelineEventsSchema.infer

export const QuestionsSchema = type(
  type({
    'accepted_answer_id?': 'number.integer',
    'answer_count?': 'number.integer',
    'answers?': 'unknown[]',
    'body?': 'string',
    'body_markdown?': 'string',
    'bounty_amount?': 'number.integer',
    'bounty_closes_date?': 'number.integer',
    'bounty_user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'can_close?': 'boolean',
    'can_flag?': 'boolean',
    'close_vote_count?': 'number.integer',
    'closed_date?': 'number.integer',
    'closed_details?': type({
      'by_users?': 'unknown[]',
      'description?': 'string',
      'on_hold?': 'boolean',
      'original_questions?': 'unknown[]',
      'reason?': 'string',
    }),
    'closed_reason?': 'string',
    'comment_count?': 'number.integer',
    'comments?': 'unknown[]',
    'community_owned_date?': 'number.integer',
    'creation_date?': 'number.integer',
    'delete_vote_count?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'downvoted?': 'boolean',
    'favorite_count?': 'number.integer',
    'favorited?': 'boolean',
    'is_answered?': 'boolean',
    'last_activity_date?': 'number.integer',
    'last_edit_date?': 'number.integer',
    'last_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'link?': 'string',
    'locked_date?': 'number.integer',
    'migrated_from?': type({
      'on_date?': 'number.integer',
      'other_site?': type({
        'aliases?': 'unknown[]',
        'api_site_parameter?': 'string',
        'audience?': 'string',
        'closed_beta_date?': 'number.integer',
        'favicon_url?': 'string',
        'high_resolution_icon_url?': 'string',
        'icon_url?': 'string',
        'launch_date?': 'number.integer',
        'logo_url?': 'string',
        'markdown_extensions?': 'unknown[]',
        'name?': 'string',
        'open_beta_date?': 'number.integer',
        'related_sites?': 'unknown[]',
        'site_state?': 'string',
        'site_type?': 'string',
        'site_url?': 'string',
        'styling?': type({
          'link_color?': 'string',
          'tag_background_color?': 'string',
          'tag_foreground_color?': 'string',
        }),
        'twitter_account?': 'string',
      }),
      'question_id?': 'number.integer',
    }),
    'migrated_to?': type({
      'on_date?': 'number.integer',
      'other_site?': type({
        'aliases?': 'unknown[]',
        'api_site_parameter?': 'string',
        'audience?': 'string',
        'closed_beta_date?': 'number.integer',
        'favicon_url?': 'string',
        'high_resolution_icon_url?': 'string',
        'icon_url?': 'string',
        'launch_date?': 'number.integer',
        'logo_url?': 'string',
        'markdown_extensions?': 'unknown[]',
        'name?': 'string',
        'open_beta_date?': 'number.integer',
        'related_sites?': 'unknown[]',
        'site_state?': 'string',
        'site_type?': 'string',
        'site_url?': 'string',
        'styling?': type({
          'link_color?': 'string',
          'tag_background_color?': 'string',
          'tag_foreground_color?': 'string',
        }),
        'twitter_account?': 'string',
      }),
      'question_id?': 'number.integer',
    }),
    'notice?': type({
      'body?': 'string',
      'creation_date?': 'number.integer',
      'owner_user_id?': 'number.integer',
    }),
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'protected_date?': 'number.integer',
    'question_id?': 'number.integer',
    'reopen_vote_count?': 'number.integer',
    'score?': 'number.integer',
    'share_link?': 'string',
    'tags?': 'unknown[]',
    'title?': 'string',
    'up_vote_count?': 'number.integer',
    'upvoted?': 'boolean',
    'view_count?': 'number.integer',
  }),
).array()

export type Questions = typeof QuestionsSchema.infer

export const ReputationChangesSchema = type(
  type({
    'link?': 'string',
    'on_date?': 'number.integer',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'reputation_change?': 'number.integer',
    'title?': 'string',
    'user_id?': 'number.integer',
    'vote_type?': 'string',
  }),
).array()

export type ReputationChanges = typeof ReputationChangesSchema.infer

export const ReputationHistorySchema = type(
  type({
    'creation_date?': 'number.integer',
    'post_id?': 'number.integer',
    'reputation_change?': 'number.integer',
    'reputation_history_type?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type ReputationHistory = typeof ReputationHistorySchema.infer

export const ReputationObjectsSchema = type(
  type({
    'link?': 'string',
    'on_date?': 'number.integer',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'reputation_change?': 'number.integer',
    'title?': 'string',
    'user_id?': 'number.integer',
    'vote_type?': 'string',
  }),
).array()

export type ReputationObjects = typeof ReputationObjectsSchema.infer

export const RevisionsSchema = type(
  type({
    'body?': 'string',
    'comment?': 'string',
    'creation_date?': 'number.integer',
    'is_rollback?': 'boolean',
    'last_body?': 'string',
    'last_tags?': 'unknown[]',
    'last_title?': 'string',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'revision_guid?': 'string',
    'revision_number?': 'number.integer',
    'revision_type?': 'string',
    'set_community_wiki?': 'boolean',
    'tags?': 'unknown[]',
    'title?': 'string',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type Revisions = typeof RevisionsSchema.infer

export const SingleFilterSchema = type({
  'filter?': 'string',
  'filter_type?': 'string',
  'included_fields?': 'unknown[]',
})

export type SingleFilter = typeof SingleFilterSchema.infer

export const SitesSchema = type(
  type({
    'aliases?': 'unknown[]',
    'api_site_parameter?': 'string',
    'audience?': 'string',
    'closed_beta_date?': 'number.integer',
    'favicon_url?': 'string',
    'high_resolution_icon_url?': 'string',
    'icon_url?': 'string',
    'launch_date?': 'number.integer',
    'logo_url?': 'string',
    'markdown_extensions?': 'unknown[]',
    'name?': 'string',
    'open_beta_date?': 'number.integer',
    'related_sites?': 'unknown[]',
    'site_state?': 'string',
    'site_type?': 'string',
    'site_url?': 'string',
    'styling?': type({
      'link_color?': 'string',
      'tag_background_color?': 'string',
      'tag_foreground_color?': 'string',
    }),
    'twitter_account?': 'string',
  }),
).array()

export type Sites = typeof SitesSchema.infer

export const SuggestedEditsSchema = type(
  type({
    'approval_date?': 'number.integer',
    'body?': 'string',
    'comment?': 'string',
    'creation_date?': 'number.integer',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'proposing_user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'rejection_date?': 'number.integer',
    'suggested_edit_id?': 'number.integer',
    'tags?': 'unknown[]',
    'title?': 'string',
  }),
).array()

export type SuggestedEdits = typeof SuggestedEditsSchema.infer

export const TagScoreObjectsSchema = type(
  type({
    'post_count?': 'number.integer',
    'score?': 'number.integer',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type TagScoreObjects = typeof TagScoreObjectsSchema.infer

export const TagSynonymsSchema = type(
  type({
    'applied_count?': 'number.integer',
    'creation_date?': 'number.integer',
    'from_tag?': 'string',
    'last_applied_date?': 'number.integer',
    'to_tag?': 'string',
  }),
).array()

export type TagSynonyms = typeof TagSynonymsSchema.infer

export const TagWikisSchema = type(
  type({
    'body?': 'string',
    'body_last_edit_date?': 'number.integer',
    'excerpt?': 'string',
    'excerpt_last_edit_date?': 'number.integer',
    'last_body_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'last_excerpt_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'tag_name?': 'string',
  }),
).array()

export type TagWikis = typeof TagWikisSchema.infer

export const TagsSchema = type(
  type({
    'count?': 'number.integer',
    'has_synonyms?': 'boolean',
    'is_moderator_only?': 'boolean',
    'is_required?': 'boolean',
    'last_activity_date?': 'number.integer',
    'name?': 'string',
    'synonyms?': 'unknown[]',
    'user_id?': 'number.integer',
  }),
).array()

export type Tags = typeof TagsSchema.infer

export const TopTagObjectsSchema = type(
  type({
    'answer_count?': 'number.integer',
    'answer_score?': 'number.integer',
    'question_count?': 'number.integer',
    'question_score?': 'number.integer',
    'tag_name?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type TopTagObjects = typeof TopTagObjectsSchema.infer

export const UserSchema = type({
  'about_me?': 'string',
  'accept_rate?': 'number.integer',
  'account_id?': 'number.integer',
  'age?': 'number.integer',
  'answer_count?': 'number.integer',
  'badge_counts?': type({
    'bronze?': 'number.integer',
    'gold?': 'number.integer',
    'silver?': 'number.integer',
  }),
  'creation_date?': 'number.integer',
  'display_name?': 'string',
  'down_vote_count?': 'number.integer',
  'is_employee?': 'boolean',
  'last_access_date?': 'number.integer',
  'last_modified_date?': 'number.integer',
  'link?': 'string',
  'location?': 'string',
  'profile_image?': 'string',
  'question_count?': 'number.integer',
  'reputation?': 'number.integer',
  'reputation_change_day?': 'number.integer',
  'reputation_change_month?': 'number.integer',
  'reputation_change_quarter?': 'number.integer',
  'reputation_change_week?': 'number.integer',
  'reputation_change_year?': 'number.integer',
  'timed_penalty_date?': 'number.integer',
  'up_vote_count?': 'number.integer',
  'user_id?': 'number.integer',
  'user_type?': 'string',
  'view_count?': 'number.integer',
  'website_url?': 'string',
})

export type User = typeof UserSchema.infer

export const UserTimelineObjectsSchema = type(
  type({
    'badge_id?': 'number.integer',
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'detail?': 'string',
    'link?': 'string',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'suggested_edit_id?': 'number.integer',
    'timeline_type?': 'string',
    'title?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type UserTimelineObjects = typeof UserTimelineObjectsSchema.infer

export const UsersSchema = type(
  type({
    'about_me?': 'string',
    'accept_rate?': 'number.integer',
    'account_id?': 'number.integer',
    'age?': 'number.integer',
    'answer_count?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'creation_date?': 'number.integer',
    'display_name?': 'string',
    'down_vote_count?': 'number.integer',
    'is_employee?': 'boolean',
    'last_access_date?': 'number.integer',
    'last_modified_date?': 'number.integer',
    'link?': 'string',
    'location?': 'string',
    'profile_image?': 'string',
    'question_count?': 'number.integer',
    'reputation?': 'number.integer',
    'reputation_change_day?': 'number.integer',
    'reputation_change_month?': 'number.integer',
    'reputation_change_quarter?': 'number.integer',
    'reputation_change_week?': 'number.integer',
    'reputation_change_year?': 'number.integer',
    'timed_penalty_date?': 'number.integer',
    'up_vote_count?': 'number.integer',
    'user_id?': 'number.integer',
    'user_type?': 'string',
    'view_count?': 'number.integer',
    'website_url?': 'string',
  }),
).array()

export type Users = typeof UsersSchema.infer

export const WritePermissionsSchema = type(
  type({
    'can_add?': 'boolean',
    'can_delete?': 'boolean',
    'can_edit?': 'boolean',
    'max_daily_actions?': 'number.integer',
    'min_seconds_between_actions?': 'number.integer',
    'object_type?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type WritePermissions = typeof WritePermissionsSchema.infer

export const Oauth20SecurityScheme = {
  description:
    "The Stack Exchange API offers user authentication via OAuth 2.0, specifically templated after Facebook's implementation. There are two flows, an explicit grant for server side applications and an implicit one for pure browser based ones.\n\n#The explicit OAuth 2.0 flow consists of the following steps:\n1. Send a user to https://stackexchange.com/oauth, with these query string parameters\n- client_id\n- scope\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these query string parameters\n- code\n- state - optional, only returned if provided in the first step\n4. POST (application/x-www-form-urlencoded) the following parameters to https://stackexchange.com/oauth/access_token\n- client_id\n- client_secret\n- code - from the previous step\n- redirect_uri - must be the same as the provided in the first step\nThis request is responded to with either an error (HTTP status code 400) or an access token of the form access_token=...&expires=1234. expires will only be set if scope does not include no_expiry, the use of which is strongly advised against unless your app truly needs perpetual access.\n\n#The implicit OAuth 2.0 flow consists of the following steps:\n\n1. Open a new window at https://stackexchange.com/oauth/dialog, with these query string parameters\n- client_id\n- scope (details)\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these parameters in the hash\n- access_token\n- expires - optional, only if scope doesn't contain no_expiry\nThe explicit flow should be used by server-side applications, with special care taken to never leak client_secret. Client side applications should use the implicit flow.\n\nOnce you have authenticated a user once, regardless of flow, subsequent re-authorizations will occur without requiring user action. Naturally, should a user revoke an applications permissions then further action will be required to re-authorize.\n\nApplications using the implicit flow can make use of our provided minimalistic Javascript SDK.\n\n#Scope\n\nWith an empty scope, authentication will only allow an application to identify a user via the /me method. In order to access other information, different scope values must be sent. Multiple values may be sent in scope by comma or space delimitting them.\n\n- read_inbox - access a user's global inbox\n- no_expiry - access_token's with this scope do not expire\n- write_access - perform write operations as a user 2.1\n- private_info - access full history of a user's private actions on the site 2.1\n\n#Desktop Applications\n\nDesktop applications cannot participate directly in OAuth 2.0 flows, however the embeddable browser controls available in most frameworks make it possible to work around this limitation.\n\nDesktop applications should use the implicit client-side flow, hosting the process within a browser control. For redirect_uri, a value of https://stackexchange.com/oauth/login_success should be used. Upon a successful authentication, access_token will be placed in the url hash as with a standard implicit authentication.\n\n#Usage\n\nAccess tokens can be passed (as access_token) to any method to grant applications an increased throttle quota. When passing an access token an app must pass its request key as well, if you don't have a request key you can obtain one by registering your application on Stack Apps (http://stackapps.com/users/login?returnurl=/apps/oauth/register).\n",
  flows: { implicit: { authorizationUrl: 'https://stackexchange.com/oauth', scopes: {} } },
  type: 'oauth2',
}

export const getAccessTokensAccessTokensHandler = defineHandler({
  param: { '~standard': type({ accessTokens: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getAccessTokensAccessTokensInvalidateHandler = defineHandler({
  param: { '~standard': type({ accessTokens: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getAnswersHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getAnswersIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getAnswersIdsCommentsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getAppsAccessTokensDeAuthenticateHandler = defineHandler({
  param: { '~standard': type({ accessTokens: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getBadgesHandler = defineHandler({
  query: {
    '~standard': type({
      'inname?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'rank' | 'name' | 'type'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getBadgesNameHandler = defineHandler({
  query: {
    '~standard': type({
      'inname?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'rank' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getBadgesRecipientsHandler = defineHandler({
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getBadgesTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'inname?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'rank' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getBadgesIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'rank' | 'name' | 'type'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getBadgesIdsRecipientsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getCommentsIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const postCommentsIdDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postCommentsIdEditHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'body?': 'string',
      'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getErrorsHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getErrorsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getFiltersCreateHandler = defineHandler({
  query: {
    '~standard': type({
      'base?': 'string',
      'exclude?': 'string',
      'include?': 'string',
      'unsafe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getFiltersFiltersHandler = defineHandler({
  param: { '~standard': type({ filters: 'string' })['~standard'] },
})

export const getInboxHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getInboxUnreadHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getInfoHandler = defineHandler({
  query: { '~standard': type({ site: 'string' })['~standard'] },
})

export const getMeHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'reputation' | 'creation' | 'name' | 'modified'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeAnswersHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeAssociatedHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getMeBadgesHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'rank' | 'name' | 'type'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeCommentsToIdHandler = defineHandler({
  param: {
    '~standard': type({
      toId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeFavoritesHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'added'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeInboxHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeInboxUnreadHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeMentionedHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeMergesHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getMeNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeNotificationsUnreadHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMePrivilegesHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeQuestionsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeQuestionsFeaturedHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeQuestionsNoAnswersHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeQuestionsUnacceptedHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeQuestionsUnansweredHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeReputationHandler = defineHandler({
  query: {
    '~standard': type({ 'filter?': 'string', 'callback?': 'string', site: 'string' })['~standard'],
  },
})

export const getMeReputationHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeReputationHistoryFullHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeSuggestedEditsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'approval' | 'rejection'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'popular' | 'activity' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeTagsTagsTopAnswersHandler = defineHandler({
  param: { '~standard': type({ tags: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeTagsTagsTopQuestionsHandler = defineHandler({
  param: { '~standard': type({ tags: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'hot' | 'week' | 'month' | 'relevance'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeTimelineHandler = defineHandler({
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeTopAnswerTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeTopQuestionTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getMeWritePermissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getNotificationsUnreadHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getPostsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getPostsIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getPostsIdsCommentsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getPostsIdsRevisionsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getPostsIdsSuggestedEditsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'approval' | 'rejection'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const postPostsIdCommentsAddHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'body?': 'string',
      'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getPrivilegesHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsHandler = defineHandler({
  query: {
    '~standard': type({
      'tagged?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'hot' | 'week' | 'month' | 'relevance'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsFeaturedHandler = defineHandler({
  query: {
    '~standard': type({
      'tagged?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsNoAnswersHandler = defineHandler({
  query: {
    '~standard': type({
      'tagged?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsUnansweredHandler = defineHandler({
  query: {
    '~standard': type({
      'tagged?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsIdsAnswersHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsIdsCommentsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsIdsLinkedHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'rank'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsIdsRelatedHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'rank'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getQuestionsIdsTimelineHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getRevisionsIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'tagged?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'relevance'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'intitle?': 'string',
      'nottagged?': 'string',
    })['~standard'],
  },
})

export const getSearchAdvancedHandler = defineHandler({
  query: {
    '~standard': type({
      'tagged?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'relevance'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'accepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'answers?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'body?': 'string',
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'migrated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'notice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'nottagged?': 'string',
      'q?': 'string',
      'title?': 'string',
      'url?': 'string',
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'views?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wiki?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    })['~standard'],
  },
})

export const getSimilarHandler = defineHandler({
  query: {
    '~standard': type({
      'tagged?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'relevance'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'nottagged?': 'string',
      'title?': 'string',
    })['~standard'],
  },
})

export const getSitesHandler = defineHandler({
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getSuggestedEditsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'approval' | 'rejection'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getSuggestedEditsIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'approval' | 'rejection'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'inname?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'popular' | 'activity' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsModeratorOnlyHandler = defineHandler({
  query: {
    '~standard': type({
      'inname?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'popular' | 'activity' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsRequiredHandler = defineHandler({
  query: {
    '~standard': type({
      'inname?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'popular' | 'activity' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsSynonymsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'applied' | 'activity'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsTagsFaqHandler = defineHandler({
  param: { '~standard': type({ tags: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsTagsInfoHandler = defineHandler({
  param: { '~standard': type({ tags: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'popular' | 'activity' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsTagsRelatedHandler = defineHandler({
  param: { '~standard': type({ tags: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsTagsSynonymsHandler = defineHandler({
  param: { '~standard': type({ tags: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'applied' | 'activity'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsTagsWikisHandler = defineHandler({
  param: { '~standard': type({ tags: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsTagTopAnswerersPeriodHandler = defineHandler({
  param: { '~standard': type({ tag: 'string', period: "'all_time' | 'month'" })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getTagsTagTopAskersPeriodHandler = defineHandler({
  param: { '~standard': type({ tag: 'string', period: "'all_time' | 'month'" })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'inname?': 'string',
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'reputation' | 'creation' | 'name' | 'modified'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersModeratorsHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'reputation' | 'creation' | 'name' | 'modified'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersModeratorsElectedHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'reputation' | 'creation' | 'name' | 'modified'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'reputation' | 'creation' | 'name' | 'modified'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsAnswersHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsAssociatedHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getUsersIdsBadgesHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'rank' | 'name' | 'type' | 'awarded'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsCommentsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsCommentsToidHandler = defineHandler({
  param: {
    '~standard': type({
      ids: 'string',
      toid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsFavoritesHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes' | 'added'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsMentionedHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsMergesHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
    })['~standard'],
  },
})

export const getUsersIdsQuestionsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsQuestionsFeaturedHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsQuestionsNoAnswersHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsQuestionsUnacceptedHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsQuestionsUnansweredHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsReputationHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsReputationHistoryHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsSuggestedEditsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'creation' | 'approval' | 'rejection'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsTagsHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'popular' | 'activity' | 'name'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdsTimelineHandler = defineHandler({
  param: { '~standard': type({ ids: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdInboxHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdInboxUnreadHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersIdNotificationsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdNotificationsUnreadHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdPrivilegesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdReputationHistoryFullHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdTagsTagsTopAnswersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      tags: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdTagsTagsTopQuestionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      tags: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'order?': "'desc' | 'asc'",
      'max?': 'string',
      'min?': 'string',
      'sort?': "'activity' | 'creation' | 'votes'",
      'fromdate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'todate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdTopAnswerTagsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdTopQuestionTagsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})

export const getUsersIdWritePermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'callback?': 'string',
      site: 'string',
    })['~standard'],
  },
})
