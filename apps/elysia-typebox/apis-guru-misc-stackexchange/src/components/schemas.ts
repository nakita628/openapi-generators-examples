import { t } from 'elysia'

export const AccessTokensSchema = t.Array(
  t.Object({
    access_token: t.Optional(t.String()),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expires_on_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    scope: t.Optional(t.Array(t.Unknown())),
  }),
)

export const AccountMergeSchema = t.Array(
  t.Object({
    merge_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    new_account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    old_account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
)

export const AnswersSchema = t.Array(
  t.Object({
    accepted: t.Optional(t.Boolean()),
    answer_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    awarded_bounty_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    awarded_bounty_users: t.Optional(t.Array(t.Unknown())),
    body: t.Optional(t.String()),
    body_markdown: t.Optional(t.String()),
    can_flag: t.Optional(t.Boolean()),
    comment_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    comments: t.Optional(t.Array(t.Unknown())),
    community_owned_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    down_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    downvoted: t.Optional(t.Boolean()),
    is_accepted: t.Optional(t.Boolean()),
    last_activity_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_edit_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_editor: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    link: t.Optional(t.String()),
    locked_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    owner: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    question_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    share_link: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.Unknown())),
    title: t.Optional(t.String()),
    up_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    upvoted: t.Optional(t.Boolean()),
  }),
)

export const BadgesSchema = t.Array(
  t.Object({
    award_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    badge_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    badge_type: t.Optional(t.String()),
    description: t.Optional(t.String()),
    link: t.Optional(t.String()),
    name: t.Optional(t.String()),
    rank: t.Optional(t.String()),
    user: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
  }),
)

export const CommentsSchema = t.Array(
  t.Object({
    body: t.Optional(t.String()),
    body_markdown: t.Optional(t.String()),
    can_flag: t.Optional(t.Boolean()),
    comment_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    edited: t.Optional(t.Boolean()),
    link: t.Optional(t.String()),
    owner: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_type: t.Optional(t.String()),
    reply_to_user: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    upvoted: t.Optional(t.Boolean()),
  }),
)

export const CreatedCommentSchema = t.Object({
  body: t.Optional(t.String()),
  body_markdown: t.Optional(t.String()),
  can_flag: t.Optional(t.Boolean()),
  comment_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  edited: t.Optional(t.Boolean()),
  link: t.Optional(t.String()),
  owner: t.Optional(
    t.Object({
      accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      badge_counts: t.Optional(
        t.Object({
          bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
      display_name: t.Optional(t.String()),
      link: t.Optional(t.String()),
      profile_image: t.Optional(t.String()),
      reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      user_type: t.Optional(t.String()),
    }),
  ),
  post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  post_type: t.Optional(t.String()),
  reply_to_user: t.Optional(
    t.Object({
      accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      badge_counts: t.Optional(
        t.Object({
          bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
      display_name: t.Optional(t.String()),
      link: t.Optional(t.String()),
      profile_image: t.Optional(t.String()),
      reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      user_type: t.Optional(t.String()),
    }),
  ),
  score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  upvoted: t.Optional(t.Boolean()),
})

export const ErrorSchema = t.Object({
  error_id: t.Optional(t.Number()),
  error_message: t.Optional(t.String()),
  error_name: t.Optional(t.String()),
})

export const ErrorsSchema = t.Array(
  t.Object({
    description: t.Optional(t.String()),
    error_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    error_name: t.Optional(t.String()),
  }),
)

export const EventsSchema = t.Array(
  t.Object({
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    event_type: t.Optional(t.String()),
    excerpt: t.Optional(t.String()),
    link: t.Optional(t.String()),
    'the id of the object (answer, comment, question, or user) the event describes': t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
  }),
)

export const FiltersSchema = t.Array(
  t.Object({
    filter: t.Optional(t.String()),
    filter_type: t.Optional(t.String()),
    included_fields: t.Optional(t.Array(t.Unknown())),
  }),
)

export const InboxItemsSchema = t.Array(
  t.Object({
    answer_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    body: t.Optional(t.String()),
    comment_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_unread: t.Optional(t.Boolean()),
    item_type: t.Optional(t.String()),
    link: t.Optional(t.String()),
    question_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    site: t.Optional(
      t.Object({
        aliases: t.Optional(t.Array(t.Unknown())),
        api_site_parameter: t.Optional(t.String()),
        audience: t.Optional(t.String()),
        closed_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        favicon_url: t.Optional(t.String()),
        high_resolution_icon_url: t.Optional(t.String()),
        icon_url: t.Optional(t.String()),
        launch_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        logo_url: t.Optional(t.String()),
        markdown_extensions: t.Optional(t.Array(t.Unknown())),
        name: t.Optional(t.String()),
        open_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        related_sites: t.Optional(t.Array(t.Unknown())),
        site_state: t.Optional(t.String()),
        site_type: t.Optional(t.String()),
        site_url: t.Optional(t.String()),
        styling: t.Optional(
          t.Object({
            link_color: t.Optional(t.String()),
            tag_background_color: t.Optional(t.String()),
            tag_foreground_color: t.Optional(t.String()),
          }),
        ),
        twitter_account: t.Optional(t.String()),
      }),
    ),
    title: t.Optional(t.String()),
  }),
)

export const InfoObjectSchema = t.Object({
  answers_per_minute: t.Optional(t.Number()),
  api_revision: t.Optional(t.String()),
  badges_per_minute: t.Optional(t.Number()),
  new_active_users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  questions_per_minute: t.Optional(t.Number()),
  site: t.Optional(
    t.Object({
      aliases: t.Optional(t.Array(t.Unknown())),
      api_site_parameter: t.Optional(t.String()),
      audience: t.Optional(t.String()),
      closed_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      favicon_url: t.Optional(t.String()),
      high_resolution_icon_url: t.Optional(t.String()),
      icon_url: t.Optional(t.String()),
      launch_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      logo_url: t.Optional(t.String()),
      markdown_extensions: t.Optional(t.Array(t.Unknown())),
      name: t.Optional(t.String()),
      open_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      related_sites: t.Optional(t.Array(t.Unknown())),
      site_state: t.Optional(t.String()),
      site_type: t.Optional(t.String()),
      site_url: t.Optional(t.String()),
      styling: t.Optional(
        t.Object({
          link_color: t.Optional(t.String()),
          tag_background_color: t.Optional(t.String()),
          tag_foreground_color: t.Optional(t.String()),
        }),
      ),
      twitter_account: t.Optional(t.String()),
    }),
  ),
  total_accepted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_answers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_badges: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_comments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_questions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_unanswered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_votes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const NetworkUsersSchema = t.Array(
  t.Object({
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    answer_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    badge_counts: t.Optional(
      t.Object({
        bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_access_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    question_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    site_name: t.Optional(t.String()),
    site_url: t.Optional(t.String()),
    top_answers: t.Optional(t.Array(t.Unknown())),
    top_questions: t.Optional(t.Array(t.Unknown())),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user_type: t.Optional(t.String()),
  }),
)

export const NotificationsSchema = t.Array(
  t.Object({
    body: t.Optional(t.String()),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_unread: t.Optional(t.Boolean()),
    notification_type: t.Optional(t.String()),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    site: t.Optional(
      t.Object({
        aliases: t.Optional(t.Array(t.Unknown())),
        api_site_parameter: t.Optional(t.String()),
        audience: t.Optional(t.String()),
        closed_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        favicon_url: t.Optional(t.String()),
        high_resolution_icon_url: t.Optional(t.String()),
        icon_url: t.Optional(t.String()),
        launch_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        logo_url: t.Optional(t.String()),
        markdown_extensions: t.Optional(t.Array(t.Unknown())),
        name: t.Optional(t.String()),
        open_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        related_sites: t.Optional(t.Array(t.Unknown())),
        site_state: t.Optional(t.String()),
        site_type: t.Optional(t.String()),
        site_url: t.Optional(t.String()),
        styling: t.Optional(
          t.Object({
            link_color: t.Optional(t.String()),
            tag_background_color: t.Optional(t.String()),
            tag_foreground_color: t.Optional(t.String()),
          }),
        ),
        twitter_account: t.Optional(t.String()),
      }),
    ),
  }),
)

export const PostsSchema = t.Array(
  t.Object({
    body: t.Optional(t.String()),
    body_markdown: t.Optional(t.String()),
    comment_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    comments: t.Optional(t.Array(t.Unknown())),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    down_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    downvoted: t.Optional(t.Boolean()),
    last_activity_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_edit_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_editor: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    link: t.Optional(t.String()),
    owner: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_type: t.Optional(t.String()),
    score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    share_link: t.Optional(t.String()),
    title: t.Optional(t.String()),
    up_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    upvoted: t.Optional(t.Boolean()),
  }),
)

export const PrivilegesSchema = t.Array(
  t.Object({
    description: t.Optional(t.String()),
    reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    short_description: t.Optional(t.String()),
  }),
)

export const QuestionTimelineEventsSchema = t.Array(
  t.Object({
    comment_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    down_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    owner: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    question_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    revision_guid: t.Optional(t.String()),
    timeline_type: t.Optional(t.String()),
    up_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
  }),
)

export const QuestionsSchema = t.Array(
  t.Object({
    accepted_answer_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    answer_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    answers: t.Optional(t.Array(t.Unknown())),
    body: t.Optional(t.String()),
    body_markdown: t.Optional(t.String()),
    bounty_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    bounty_closes_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    bounty_user: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    can_close: t.Optional(t.Boolean()),
    can_flag: t.Optional(t.Boolean()),
    close_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    closed_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    closed_details: t.Optional(
      t.Object({
        by_users: t.Optional(t.Array(t.Unknown())),
        description: t.Optional(t.String()),
        on_hold: t.Optional(t.Boolean()),
        original_questions: t.Optional(t.Array(t.Unknown())),
        reason: t.Optional(t.String()),
      }),
    ),
    closed_reason: t.Optional(t.String()),
    comment_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    comments: t.Optional(t.Array(t.Unknown())),
    community_owned_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    delete_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    down_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    downvoted: t.Optional(t.Boolean()),
    favorite_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    favorited: t.Optional(t.Boolean()),
    is_answered: t.Optional(t.Boolean()),
    last_activity_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_edit_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_editor: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    link: t.Optional(t.String()),
    locked_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    migrated_from: t.Optional(
      t.Object({
        on_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        other_site: t.Optional(
          t.Object({
            aliases: t.Optional(t.Array(t.Unknown())),
            api_site_parameter: t.Optional(t.String()),
            audience: t.Optional(t.String()),
            closed_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            favicon_url: t.Optional(t.String()),
            high_resolution_icon_url: t.Optional(t.String()),
            icon_url: t.Optional(t.String()),
            launch_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            logo_url: t.Optional(t.String()),
            markdown_extensions: t.Optional(t.Array(t.Unknown())),
            name: t.Optional(t.String()),
            open_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            related_sites: t.Optional(t.Array(t.Unknown())),
            site_state: t.Optional(t.String()),
            site_type: t.Optional(t.String()),
            site_url: t.Optional(t.String()),
            styling: t.Optional(
              t.Object({
                link_color: t.Optional(t.String()),
                tag_background_color: t.Optional(t.String()),
                tag_foreground_color: t.Optional(t.String()),
              }),
            ),
            twitter_account: t.Optional(t.String()),
          }),
        ),
        question_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    migrated_to: t.Optional(
      t.Object({
        on_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        other_site: t.Optional(
          t.Object({
            aliases: t.Optional(t.Array(t.Unknown())),
            api_site_parameter: t.Optional(t.String()),
            audience: t.Optional(t.String()),
            closed_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            favicon_url: t.Optional(t.String()),
            high_resolution_icon_url: t.Optional(t.String()),
            icon_url: t.Optional(t.String()),
            launch_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            logo_url: t.Optional(t.String()),
            markdown_extensions: t.Optional(t.Array(t.Unknown())),
            name: t.Optional(t.String()),
            open_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            related_sites: t.Optional(t.Array(t.Unknown())),
            site_state: t.Optional(t.String()),
            site_type: t.Optional(t.String()),
            site_url: t.Optional(t.String()),
            styling: t.Optional(
              t.Object({
                link_color: t.Optional(t.String()),
                tag_background_color: t.Optional(t.String()),
                tag_foreground_color: t.Optional(t.String()),
              }),
            ),
            twitter_account: t.Optional(t.String()),
          }),
        ),
        question_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    notice: t.Optional(
      t.Object({
        body: t.Optional(t.String()),
        creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        owner_user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    owner: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    protected_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    question_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reopen_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    share_link: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.Unknown())),
    title: t.Optional(t.String()),
    up_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    upvoted: t.Optional(t.Boolean()),
    view_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
)

export const ReputationChangesSchema = t.Array(
  t.Object({
    link: t.Optional(t.String()),
    on_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_type: t.Optional(t.String()),
    reputation_change: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vote_type: t.Optional(t.String()),
  }),
)

export const ReputationHistorySchema = t.Array(
  t.Object({
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation_change: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation_history_type: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
)

export const ReputationObjectsSchema = t.Array(
  t.Object({
    link: t.Optional(t.String()),
    on_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_type: t.Optional(t.String()),
    reputation_change: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    vote_type: t.Optional(t.String()),
  }),
)

export const RevisionsSchema = t.Array(
  t.Object({
    body: t.Optional(t.String()),
    comment: t.Optional(t.String()),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_rollback: t.Optional(t.Boolean()),
    last_body: t.Optional(t.String()),
    last_tags: t.Optional(t.Array(t.Unknown())),
    last_title: t.Optional(t.String()),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_type: t.Optional(t.String()),
    revision_guid: t.Optional(t.String()),
    revision_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    revision_type: t.Optional(t.String()),
    set_community_wiki: t.Optional(t.Boolean()),
    tags: t.Optional(t.Array(t.Unknown())),
    title: t.Optional(t.String()),
    user: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
  }),
)

export const SingleFilterSchema = t.Object({
  filter: t.Optional(t.String()),
  filter_type: t.Optional(t.String()),
  included_fields: t.Optional(t.Array(t.Unknown())),
})

export const SitesSchema = t.Array(
  t.Object({
    aliases: t.Optional(t.Array(t.Unknown())),
    api_site_parameter: t.Optional(t.String()),
    audience: t.Optional(t.String()),
    closed_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    favicon_url: t.Optional(t.String()),
    high_resolution_icon_url: t.Optional(t.String()),
    icon_url: t.Optional(t.String()),
    launch_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    logo_url: t.Optional(t.String()),
    markdown_extensions: t.Optional(t.Array(t.Unknown())),
    name: t.Optional(t.String()),
    open_beta_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    related_sites: t.Optional(t.Array(t.Unknown())),
    site_state: t.Optional(t.String()),
    site_type: t.Optional(t.String()),
    site_url: t.Optional(t.String()),
    styling: t.Optional(
      t.Object({
        link_color: t.Optional(t.String()),
        tag_background_color: t.Optional(t.String()),
        tag_foreground_color: t.Optional(t.String()),
      }),
    ),
    twitter_account: t.Optional(t.String()),
  }),
)

export const SuggestedEditsSchema = t.Array(
  t.Object({
    approval_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    body: t.Optional(t.String()),
    comment: t.Optional(t.String()),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_type: t.Optional(t.String()),
    proposing_user: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    rejection_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    suggested_edit_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tags: t.Optional(t.Array(t.Unknown())),
    title: t.Optional(t.String()),
  }),
)

export const TagScoreObjectsSchema = t.Array(
  t.Object({
    post_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
  }),
)

export const TagSynonymsSchema = t.Array(
  t.Object({
    applied_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    from_tag: t.Optional(t.String()),
    last_applied_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    to_tag: t.Optional(t.String()),
  }),
)

export const TagWikisSchema = t.Array(
  t.Object({
    body: t.Optional(t.String()),
    body_last_edit_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    excerpt: t.Optional(t.String()),
    excerpt_last_edit_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_body_editor: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    last_excerpt_editor: t.Optional(
      t.Object({
        accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        badge_counts: t.Optional(
          t.Object({
            bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        display_name: t.Optional(t.String()),
        link: t.Optional(t.String()),
        profile_image: t.Optional(t.String()),
        reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user_type: t.Optional(t.String()),
      }),
    ),
    tag_name: t.Optional(t.String()),
  }),
)

export const TagsSchema = t.Array(
  t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    has_synonyms: t.Optional(t.Boolean()),
    is_moderator_only: t.Optional(t.Boolean()),
    is_required: t.Optional(t.Boolean()),
    last_activity_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    synonyms: t.Optional(t.Array(t.Unknown())),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
)

export const TopTagObjectsSchema = t.Array(
  t.Object({
    answer_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    answer_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    question_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    question_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tag_name: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
)

export const UserSchema = t.Object({
  about_me: t.Optional(t.String()),
  accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  age: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  answer_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  badge_counts: t.Optional(
    t.Object({
      bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  display_name: t.Optional(t.String()),
  down_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_employee: t.Optional(t.Boolean()),
  last_access_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_modified_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  link: t.Optional(t.String()),
  location: t.Optional(t.String()),
  profile_image: t.Optional(t.String()),
  question_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reputation_change_day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reputation_change_month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reputation_change_quarter: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reputation_change_week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reputation_change_year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  timed_penalty_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  up_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  user_type: t.Optional(t.String()),
  view_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  website_url: t.Optional(t.String()),
})

export const UserTimelineObjectsSchema = t.Array(
  t.Object({
    badge_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    comment_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    detail: t.Optional(t.String()),
    link: t.Optional(t.String()),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_type: t.Optional(t.String()),
    suggested_edit_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeline_type: t.Optional(t.String()),
    title: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
)

export const UsersSchema = t.Array(
  t.Object({
    about_me: t.Optional(t.String()),
    accept_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    age: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    answer_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    badge_counts: t.Optional(
      t.Object({
        bronze: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        gold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        silver: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    creation_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    display_name: t.Optional(t.String()),
    down_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_employee: t.Optional(t.Boolean()),
    last_access_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_modified_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    link: t.Optional(t.String()),
    location: t.Optional(t.String()),
    profile_image: t.Optional(t.String()),
    question_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation_change_day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation_change_month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation_change_quarter: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation_change_week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reputation_change_year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timed_penalty_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    up_vote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user_type: t.Optional(t.String()),
    view_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    website_url: t.Optional(t.String()),
  }),
)

export const WritePermissionsSchema = t.Array(
  t.Object({
    can_add: t.Optional(t.Boolean()),
    can_delete: t.Optional(t.Boolean()),
    can_edit: t.Optional(t.Boolean()),
    max_daily_actions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_seconds_between_actions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    object_type: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
)
