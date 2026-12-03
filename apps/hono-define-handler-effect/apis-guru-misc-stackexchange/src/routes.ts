import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessTokensSchema = Schema.Array(
  Schema.Struct({
    access_token: Schema.optionalKey(Schema.String),
    account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    expires_on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    scope: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  }),
)

export type AccessTokens = Schema.Schema.Type<typeof AccessTokensSchema>

export const AccountMergeSchema = Schema.Array(
  Schema.Struct({
    merge_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    new_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    old_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type AccountMerge = Schema.Schema.Type<typeof AccountMergeSchema>

export const AnswersSchema = Schema.Array(
  Schema.Struct({
    accepted: Schema.optionalKey(Schema.Boolean),
    answer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    awarded_bounty_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    awarded_bounty_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    can_flag: Schema.optionalKey(Schema.Boolean),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    community_owned_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    downvoted: Schema.optionalKey(Schema.Boolean),
    is_accepted: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    link: Schema.optionalKey(Schema.String),
    locked_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    share_link: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
  }),
)

export type Answers = Schema.Schema.Type<typeof AnswersSchema>

export const BadgesSchema = Schema.Array(
  Schema.Struct({
    award_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_type: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    rank: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type Badges = Schema.Schema.Type<typeof BadgesSchema>

export const CommentsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    can_flag: Schema.optionalKey(Schema.Boolean),
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    edited: Schema.optionalKey(Schema.Boolean),
    link: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    reply_to_user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
  }),
)

export type Comments = Schema.Schema.Type<typeof CommentsSchema>

export const CreatedCommentSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  body_markdown: Schema.optionalKey(Schema.String),
  can_flag: Schema.optionalKey(Schema.Boolean),
  comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  edited: Schema.optionalKey(Schema.Boolean),
  link: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(
    Schema.Struct({
      accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      badge_counts: Schema.optionalKey(
        Schema.Struct({
          bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      display_name: Schema.optionalKey(Schema.String),
      link: Schema.optionalKey(Schema.String),
      profile_image: Schema.optionalKey(Schema.String),
      reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_type: Schema.optionalKey(Schema.String),
    }),
  ),
  post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  post_type: Schema.optionalKey(Schema.String),
  reply_to_user: Schema.optionalKey(
    Schema.Struct({
      accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      badge_counts: Schema.optionalKey(
        Schema.Struct({
          bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      display_name: Schema.optionalKey(Schema.String),
      link: Schema.optionalKey(Schema.String),
      profile_image: Schema.optionalKey(Schema.String),
      reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_type: Schema.optionalKey(Schema.String),
    }),
  ),
  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  upvoted: Schema.optionalKey(Schema.Boolean),
})

export type CreatedComment = Schema.Schema.Type<typeof CreatedCommentSchema>

export const ErrorSchema = Schema.Struct({
  error_id: Schema.optionalKey(Schema.Number),
  error_message: Schema.optionalKey(Schema.String),
  error_name: Schema.optionalKey(Schema.String),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorsSchema = Schema.Array(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    error_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    error_name: Schema.optionalKey(Schema.String),
  }),
)

export type Errors = Schema.Schema.Type<typeof ErrorsSchema>

export const EventsSchema = Schema.Array(
  Schema.Struct({
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    event_type: Schema.optionalKey(Schema.String),
    excerpt: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    'the id of the object (answer, comment, question, or user) the event describes':
      Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type Events = Schema.Schema.Type<typeof EventsSchema>

export const FiltersSchema = Schema.Array(
  Schema.Struct({
    filter: Schema.optionalKey(Schema.String),
    filter_type: Schema.optionalKey(Schema.String),
    included_fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  }),
)

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

export const InboxItemsSchema = Schema.Array(
  Schema.Struct({
    answer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    body: Schema.optionalKey(Schema.String),
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_unread: Schema.optionalKey(Schema.Boolean),
    item_type: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    site: Schema.optionalKey(
      Schema.Struct({
        aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        api_site_parameter: Schema.optionalKey(Schema.String),
        audience: Schema.optionalKey(Schema.String),
        closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        favicon_url: Schema.optionalKey(Schema.String),
        high_resolution_icon_url: Schema.optionalKey(Schema.String),
        icon_url: Schema.optionalKey(Schema.String),
        launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        logo_url: Schema.optionalKey(Schema.String),
        markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        name: Schema.optionalKey(Schema.String),
        open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        site_state: Schema.optionalKey(Schema.String),
        site_type: Schema.optionalKey(Schema.String),
        site_url: Schema.optionalKey(Schema.String),
        styling: Schema.optionalKey(
          Schema.Struct({
            link_color: Schema.optionalKey(Schema.String),
            tag_background_color: Schema.optionalKey(Schema.String),
            tag_foreground_color: Schema.optionalKey(Schema.String),
          }),
        ),
        twitter_account: Schema.optionalKey(Schema.String),
      }),
    ),
    title: Schema.optionalKey(Schema.String),
  }),
)

export type InboxItems = Schema.Schema.Type<typeof InboxItemsSchema>

export const InfoObjectSchema = Schema.Struct({
  answers_per_minute: Schema.optionalKey(Schema.Number),
  api_revision: Schema.optionalKey(Schema.String),
  badges_per_minute: Schema.optionalKey(Schema.Number),
  new_active_users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  questions_per_minute: Schema.optionalKey(Schema.Number),
  site: Schema.optionalKey(
    Schema.Struct({
      aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      api_site_parameter: Schema.optionalKey(Schema.String),
      audience: Schema.optionalKey(Schema.String),
      closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      favicon_url: Schema.optionalKey(Schema.String),
      high_resolution_icon_url: Schema.optionalKey(Schema.String),
      icon_url: Schema.optionalKey(Schema.String),
      launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      logo_url: Schema.optionalKey(Schema.String),
      markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      name: Schema.optionalKey(Schema.String),
      open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      site_state: Schema.optionalKey(Schema.String),
      site_type: Schema.optionalKey(Schema.String),
      site_url: Schema.optionalKey(Schema.String),
      styling: Schema.optionalKey(
        Schema.Struct({
          link_color: Schema.optionalKey(Schema.String),
          tag_background_color: Schema.optionalKey(Schema.String),
          tag_foreground_color: Schema.optionalKey(Schema.String),
        }),
      ),
      twitter_account: Schema.optionalKey(Schema.String),
    }),
  ),
  total_accepted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_answers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_badges: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_comments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_questions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_unanswered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_votes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type InfoObject = Schema.Schema.Type<typeof InfoObjectSchema>

export const NetworkUsersSchema = Schema.Array(
  Schema.Struct({
    account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_counts: Schema.optionalKey(
      Schema.Struct({
        bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_access_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    site_name: Schema.optionalKey(Schema.String),
    site_url: Schema.optionalKey(Schema.String),
    top_answers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    top_questions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user_type: Schema.optionalKey(Schema.String),
  }),
)

export type NetworkUsers = Schema.Schema.Type<typeof NetworkUsersSchema>

export const NotificationsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_unread: Schema.optionalKey(Schema.Boolean),
    notification_type: Schema.optionalKey(Schema.String),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    site: Schema.optionalKey(
      Schema.Struct({
        aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        api_site_parameter: Schema.optionalKey(Schema.String),
        audience: Schema.optionalKey(Schema.String),
        closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        favicon_url: Schema.optionalKey(Schema.String),
        high_resolution_icon_url: Schema.optionalKey(Schema.String),
        icon_url: Schema.optionalKey(Schema.String),
        launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        logo_url: Schema.optionalKey(Schema.String),
        markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        name: Schema.optionalKey(Schema.String),
        open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        site_state: Schema.optionalKey(Schema.String),
        site_type: Schema.optionalKey(Schema.String),
        site_url: Schema.optionalKey(Schema.String),
        styling: Schema.optionalKey(
          Schema.Struct({
            link_color: Schema.optionalKey(Schema.String),
            tag_background_color: Schema.optionalKey(Schema.String),
            tag_foreground_color: Schema.optionalKey(Schema.String),
          }),
        ),
        twitter_account: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const PostsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    downvoted: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    link: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    share_link: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
  }),
)

export type Posts = Schema.Schema.Type<typeof PostsSchema>

export const PrivilegesSchema = Schema.Array(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    short_description: Schema.optionalKey(Schema.String),
  }),
)

export type Privileges = Schema.Schema.Type<typeof PrivilegesSchema>

export const QuestionTimelineEventsSchema = Schema.Array(
  Schema.Struct({
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    revision_guid: Schema.optionalKey(Schema.String),
    timeline_type: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type QuestionTimelineEvents = Schema.Schema.Type<typeof QuestionTimelineEventsSchema>

export const QuestionsSchema = Schema.Array(
  Schema.Struct({
    accepted_answer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    bounty_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    bounty_closes_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    bounty_user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    can_close: Schema.optionalKey(Schema.Boolean),
    can_flag: Schema.optionalKey(Schema.Boolean),
    close_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    closed_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    closed_details: Schema.optionalKey(
      Schema.Struct({
        by_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        description: Schema.optionalKey(Schema.String),
        on_hold: Schema.optionalKey(Schema.Boolean),
        original_questions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        reason: Schema.optionalKey(Schema.String),
      }),
    ),
    closed_reason: Schema.optionalKey(Schema.String),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    community_owned_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    delete_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    downvoted: Schema.optionalKey(Schema.Boolean),
    favorite_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    favorited: Schema.optionalKey(Schema.Boolean),
    is_answered: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    link: Schema.optionalKey(Schema.String),
    locked_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    migrated_from: Schema.optionalKey(
      Schema.Struct({
        on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        other_site: Schema.optionalKey(
          Schema.Struct({
            aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            api_site_parameter: Schema.optionalKey(Schema.String),
            audience: Schema.optionalKey(Schema.String),
            closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            favicon_url: Schema.optionalKey(Schema.String),
            high_resolution_icon_url: Schema.optionalKey(Schema.String),
            icon_url: Schema.optionalKey(Schema.String),
            launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            logo_url: Schema.optionalKey(Schema.String),
            markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            name: Schema.optionalKey(Schema.String),
            open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            site_state: Schema.optionalKey(Schema.String),
            site_type: Schema.optionalKey(Schema.String),
            site_url: Schema.optionalKey(Schema.String),
            styling: Schema.optionalKey(
              Schema.Struct({
                link_color: Schema.optionalKey(Schema.String),
                tag_background_color: Schema.optionalKey(Schema.String),
                tag_foreground_color: Schema.optionalKey(Schema.String),
              }),
            ),
            twitter_account: Schema.optionalKey(Schema.String),
          }),
        ),
        question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    migrated_to: Schema.optionalKey(
      Schema.Struct({
        on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        other_site: Schema.optionalKey(
          Schema.Struct({
            aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            api_site_parameter: Schema.optionalKey(Schema.String),
            audience: Schema.optionalKey(Schema.String),
            closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            favicon_url: Schema.optionalKey(Schema.String),
            high_resolution_icon_url: Schema.optionalKey(Schema.String),
            icon_url: Schema.optionalKey(Schema.String),
            launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            logo_url: Schema.optionalKey(Schema.String),
            markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            name: Schema.optionalKey(Schema.String),
            open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            site_state: Schema.optionalKey(Schema.String),
            site_type: Schema.optionalKey(Schema.String),
            site_url: Schema.optionalKey(Schema.String),
            styling: Schema.optionalKey(
              Schema.Struct({
                link_color: Schema.optionalKey(Schema.String),
                tag_background_color: Schema.optionalKey(Schema.String),
                tag_foreground_color: Schema.optionalKey(Schema.String),
              }),
            ),
            twitter_account: Schema.optionalKey(Schema.String),
          }),
        ),
        question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    notice: Schema.optionalKey(
      Schema.Struct({
        body: Schema.optionalKey(Schema.String),
        creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        owner_user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    protected_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reopen_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    share_link: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
    view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type Questions = Schema.Schema.Type<typeof QuestionsSchema>

export const ReputationChangesSchema = Schema.Array(
  Schema.Struct({
    link: Schema.optionalKey(Schema.String),
    on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    reputation_change: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    title: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    vote_type: Schema.optionalKey(Schema.String),
  }),
)

export type ReputationChanges = Schema.Schema.Type<typeof ReputationChangesSchema>

export const ReputationHistorySchema = Schema.Array(
  Schema.Struct({
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_history_type: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type ReputationHistory = Schema.Schema.Type<typeof ReputationHistorySchema>

export const ReputationObjectsSchema = Schema.Array(
  Schema.Struct({
    link: Schema.optionalKey(Schema.String),
    on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    reputation_change: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    title: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    vote_type: Schema.optionalKey(Schema.String),
  }),
)

export type ReputationObjects = Schema.Schema.Type<typeof ReputationObjectsSchema>

export const RevisionsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    comment: Schema.optionalKey(Schema.String),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_rollback: Schema.optionalKey(Schema.Boolean),
    last_body: Schema.optionalKey(Schema.String),
    last_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    last_title: Schema.optionalKey(Schema.String),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    revision_guid: Schema.optionalKey(Schema.String),
    revision_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    revision_type: Schema.optionalKey(Schema.String),
    set_community_wiki: Schema.optionalKey(Schema.Boolean),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type Revisions = Schema.Schema.Type<typeof RevisionsSchema>

export const SingleFilterSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.String),
  filter_type: Schema.optionalKey(Schema.String),
  included_fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})

export type SingleFilter = Schema.Schema.Type<typeof SingleFilterSchema>

export const SitesSchema = Schema.Array(
  Schema.Struct({
    aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    api_site_parameter: Schema.optionalKey(Schema.String),
    audience: Schema.optionalKey(Schema.String),
    closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    favicon_url: Schema.optionalKey(Schema.String),
    high_resolution_icon_url: Schema.optionalKey(Schema.String),
    icon_url: Schema.optionalKey(Schema.String),
    launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    logo_url: Schema.optionalKey(Schema.String),
    markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    name: Schema.optionalKey(Schema.String),
    open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    site_state: Schema.optionalKey(Schema.String),
    site_type: Schema.optionalKey(Schema.String),
    site_url: Schema.optionalKey(Schema.String),
    styling: Schema.optionalKey(
      Schema.Struct({
        link_color: Schema.optionalKey(Schema.String),
        tag_background_color: Schema.optionalKey(Schema.String),
        tag_foreground_color: Schema.optionalKey(Schema.String),
      }),
    ),
    twitter_account: Schema.optionalKey(Schema.String),
  }),
)

export type Sites = Schema.Schema.Type<typeof SitesSchema>

export const SuggestedEditsSchema = Schema.Array(
  Schema.Struct({
    approval_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    body: Schema.optionalKey(Schema.String),
    comment: Schema.optionalKey(Schema.String),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    proposing_user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    rejection_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    suggested_edit_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
  }),
)

export type SuggestedEdits = Schema.Schema.Type<typeof SuggestedEditsSchema>

export const TagScoreObjectsSchema = Schema.Array(
  Schema.Struct({
    post_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type TagScoreObjects = Schema.Schema.Type<typeof TagScoreObjectsSchema>

export const TagSynonymsSchema = Schema.Array(
  Schema.Struct({
    applied_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    from_tag: Schema.optionalKey(Schema.String),
    last_applied_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    to_tag: Schema.optionalKey(Schema.String),
  }),
)

export type TagSynonyms = Schema.Schema.Type<typeof TagSynonymsSchema>

export const TagWikisSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    body_last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    excerpt: Schema.optionalKey(Schema.String),
    excerpt_last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_body_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    last_excerpt_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    tag_name: Schema.optionalKey(Schema.String),
  }),
)

export type TagWikis = Schema.Schema.Type<typeof TagWikisSchema>

export const TagsSchema = Schema.Array(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    has_synonyms: Schema.optionalKey(Schema.Boolean),
    is_moderator_only: Schema.optionalKey(Schema.Boolean),
    is_required: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    name: Schema.optionalKey(Schema.String),
    synonyms: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type Tags = Schema.Schema.Type<typeof TagsSchema>

export const TopTagObjectsSchema = Schema.Array(
  Schema.Struct({
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tag_name: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type TopTagObjects = Schema.Schema.Type<typeof TopTagObjectsSchema>

export const UserSchema = Schema.Struct({
  about_me: Schema.optionalKey(Schema.String),
  accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  badge_counts: Schema.optionalKey(
    Schema.Struct({
      bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  display_name: Schema.optionalKey(Schema.String),
  down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_employee: Schema.optionalKey(Schema.Boolean),
  last_access_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_modified_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  link: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(Schema.String),
  question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_quarter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timed_penalty_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_type: Schema.optionalKey(Schema.String),
  view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  website_url: Schema.optionalKey(Schema.String),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserTimelineObjectsSchema = Schema.Array(
  Schema.Struct({
    badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    detail: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    suggested_edit_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    timeline_type: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type UserTimelineObjects = Schema.Schema.Type<typeof UserTimelineObjectsSchema>

export const UsersSchema = Schema.Array(
  Schema.Struct({
    about_me: Schema.optionalKey(Schema.String),
    accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_counts: Schema.optionalKey(
      Schema.Struct({
        bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    display_name: Schema.optionalKey(Schema.String),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_employee: Schema.optionalKey(Schema.Boolean),
    last_access_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_modified_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    link: Schema.optionalKey(Schema.String),
    location: Schema.optionalKey(Schema.String),
    profile_image: Schema.optionalKey(Schema.String),
    question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_quarter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    timed_penalty_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user_type: Schema.optionalKey(Schema.String),
    view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    website_url: Schema.optionalKey(Schema.String),
  }),
)

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const WritePermissionsSchema = Schema.Array(
  Schema.Struct({
    can_add: Schema.optionalKey(Schema.Boolean),
    can_delete: Schema.optionalKey(Schema.Boolean),
    can_edit: Schema.optionalKey(Schema.Boolean),
    max_daily_actions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    min_seconds_between_actions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    object_type: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type WritePermissions = Schema.Schema.Type<typeof WritePermissionsSchema>

export const Oauth20SecurityScheme = {
  description:
    "The Stack Exchange API offers user authentication via OAuth 2.0, specifically templated after Facebook's implementation. There are two flows, an explicit grant for server side applications and an implicit one for pure browser based ones.\n\n#The explicit OAuth 2.0 flow consists of the following steps:\n1. Send a user to https://stackexchange.com/oauth, with these query string parameters\n- client_id\n- scope\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these query string parameters\n- code\n- state - optional, only returned if provided in the first step\n4. POST (application/x-www-form-urlencoded) the following parameters to https://stackexchange.com/oauth/access_token\n- client_id\n- client_secret\n- code - from the previous step\n- redirect_uri - must be the same as the provided in the first step\nThis request is responded to with either an error (HTTP status code 400) or an access token of the form access_token=...&expires=1234. expires will only be set if scope does not include no_expiry, the use of which is strongly advised against unless your app truly needs perpetual access.\n\n#The implicit OAuth 2.0 flow consists of the following steps:\n\n1. Open a new window at https://stackexchange.com/oauth/dialog, with these query string parameters\n- client_id\n- scope (details)\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these parameters in the hash\n- access_token\n- expires - optional, only if scope doesn't contain no_expiry\nThe explicit flow should be used by server-side applications, with special care taken to never leak client_secret. Client side applications should use the implicit flow.\n\nOnce you have authenticated a user once, regardless of flow, subsequent re-authorizations will occur without requiring user action. Naturally, should a user revoke an applications permissions then further action will be required to re-authorize.\n\nApplications using the implicit flow can make use of our provided minimalistic Javascript SDK.\n\n#Scope\n\nWith an empty scope, authentication will only allow an application to identify a user via the /me method. In order to access other information, different scope values must be sent. Multiple values may be sent in scope by comma or space delimitting them.\n\n- read_inbox - access a user's global inbox\n- no_expiry - access_token's with this scope do not expire\n- write_access - perform write operations as a user 2.1\n- private_info - access full history of a user's private actions on the site 2.1\n\n#Desktop Applications\n\nDesktop applications cannot participate directly in OAuth 2.0 flows, however the embeddable browser controls available in most frameworks make it possible to work around this limitation.\n\nDesktop applications should use the implicit client-side flow, hosting the process within a browser control. For redirect_uri, a value of https://stackexchange.com/oauth/login_success should be used. Upon a successful authentication, access_token will be placed in the url hash as with a standard implicit authentication.\n\n#Usage\n\nAccess tokens can be passed (as access_token) to any method to grant applications an increased throttle quota. When passing an access token an app must pass its request key as well, if you don't have a request key you can obtain one by registering your application on Stack Apps (http://stackapps.com/users/login?returnurl=/apps/oauth/register).\n",
  flows: { implicit: { authorizationUrl: 'https://stackexchange.com/oauth', scopes: {} } },
  type: 'oauth2',
}

export const getAccessTokensAccessTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accessTokens: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccessTokensAccessTokensInvalidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accessTokens: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAnswersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getAnswersIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getAnswersIdsCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getAppsAccessTokensDeAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accessTokens: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBadgesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inname: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['rank', 'name', 'type'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getBadgesNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inname: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['rank', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getBadgesRecipientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getBadgesTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inname: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['rank', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getBadgesIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['rank', 'name', 'type'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getBadgesIdsRecipientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getCommentsIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const postCommentsIdDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      preview: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postCommentsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      body: Schema.optionalKey(Schema.String),
      preview: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getErrorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getErrorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getFiltersCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      base: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
      unsafe: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getFiltersFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filters: Schema.String })),
})

export const getInboxHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getInboxUnreadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ site: Schema.String })),
})

export const getMeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['reputation', 'creation', 'name', 'modified'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeAnswersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeAssociatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMeBadgesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['rank', 'name', 'type'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeCommentsToIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      toId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeFavoritesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'added'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeInboxHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeInboxUnreadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getMeMentionedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeMergesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMeNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeNotificationsUnreadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMePrivilegesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeQuestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeQuestionsFeaturedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeQuestionsNoAnswersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeQuestionsUnacceptedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeQuestionsUnansweredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeReputationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeReputationHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeReputationHistoryFullHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeSuggestedEditsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'approval', 'rejection'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['popular', 'activity', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeTagsTagsTopAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeTagsTagsTopQuestionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Literals(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance']),
      ),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeTimelineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeTopAnswerTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeTopQuestionTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getMeWritePermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getNotificationsUnreadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPostsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getPostsIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getPostsIdsCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getPostsIdsRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getPostsIdsSuggestedEditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'approval', 'rejection'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const postPostsIdCommentsAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      body: Schema.optionalKey(Schema.String),
      preview: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getPrivilegesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagged: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Literals(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance']),
      ),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsFeaturedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagged: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsNoAnswersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagged: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsUnansweredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagged: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsIdsAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsIdsCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsIdsLinkedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'rank'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsIdsRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'rank'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getQuestionsIdsTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getRevisionsIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagged: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'relevance'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      intitle: Schema.optionalKey(Schema.String),
      nottagged: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSearchAdvancedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagged: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'relevance'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      accepted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
      ),
      answers: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      body: Schema.optionalKey(Schema.String),
      closed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
      ),
      migrated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
      ),
      notice: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
      ),
      nottagged: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      views: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      wiki: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
      ),
    }),
  ),
})

export const getSimilarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagged: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'relevance'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      nottagged: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSuggestedEditsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'approval', 'rejection'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getSuggestedEditsIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'approval', 'rejection'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inname: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['popular', 'activity', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsModeratorOnlyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inname: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['popular', 'activity', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsRequiredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inname: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['popular', 'activity', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsSynonymsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'applied', 'activity'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsTagsFaqHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsTagsInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['popular', 'activity', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsTagsRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsTagsSynonymsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'applied', 'activity'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsTagsWikisHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsTagTopAnswerersPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String, period: Schema.Literals(['all_time', 'month']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getTagsTagTopAskersPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String, period: Schema.Literals(['all_time', 'month']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inname: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['reputation', 'creation', 'name', 'modified'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['reputation', 'creation', 'name', 'modified'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersModeratorsElectedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['reputation', 'creation', 'name', 'modified'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['reputation', 'creation', 'name', 'modified'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsAssociatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdsBadgesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['rank', 'name', 'type', 'awarded'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsCommentsToidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String,
      toid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'added'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsMentionedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsMergesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdsQuestionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsQuestionsFeaturedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsQuestionsNoAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsQuestionsUnacceptedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsQuestionsUnansweredHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsReputationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsReputationHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsSuggestedEditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creation', 'approval', 'rejection'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['popular', 'activity', 'name'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdsTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdInboxHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdInboxUnreadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
      since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getUsersIdNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdNotificationsUnreadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdPrivilegesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdReputationHistoryFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdTagsTagsTopAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      tags: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdTagsTagsTopQuestionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      tags: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
      fromdate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      todate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdTopAnswerTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdTopQuestionTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})

export const getUsersIdWritePermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      site: Schema.String,
    }),
  ),
})
