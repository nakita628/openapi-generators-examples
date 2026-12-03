import { Type, type Static } from 'typebox'

export const AccessTokensSchema = Type.Array(
  Type.Object({
    access_token: Type.Optional(Type.String()),
    account_id: Type.Optional(Type.Integer()),
    expires_on_date: Type.Optional(Type.Integer()),
    scope: Type.Optional(Type.Array(Type.Any())),
  }),
  { ref: 'access_tokens' },
)

export type AccessTokens = Static<typeof AccessTokensSchema>

export const AccountMergeSchema = Type.Array(
  Type.Object({
    merge_date: Type.Optional(Type.Integer()),
    new_account_id: Type.Optional(Type.Integer()),
    old_account_id: Type.Optional(Type.Integer()),
  }),
  { ref: 'account_merge' },
)

export type AccountMerge = Static<typeof AccountMergeSchema>

export const AnswersSchema = Type.Array(
  Type.Object({
    accepted: Type.Optional(Type.Boolean()),
    answer_id: Type.Optional(Type.Integer()),
    awarded_bounty_amount: Type.Optional(Type.Integer()),
    awarded_bounty_users: Type.Optional(Type.Array(Type.Any())),
    body: Type.Optional(Type.String()),
    body_markdown: Type.Optional(Type.String()),
    can_flag: Type.Optional(Type.Boolean()),
    comment_count: Type.Optional(Type.Integer()),
    comments: Type.Optional(Type.Array(Type.Any())),
    community_owned_date: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    down_vote_count: Type.Optional(Type.Integer()),
    downvoted: Type.Optional(Type.Boolean()),
    is_accepted: Type.Optional(Type.Boolean()),
    last_activity_date: Type.Optional(Type.Integer()),
    last_edit_date: Type.Optional(Type.Integer()),
    last_editor: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    link: Type.Optional(Type.String()),
    locked_date: Type.Optional(Type.Integer()),
    owner: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    question_id: Type.Optional(Type.Integer()),
    score: Type.Optional(Type.Integer()),
    share_link: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.Any())),
    title: Type.Optional(Type.String()),
    up_vote_count: Type.Optional(Type.Integer()),
    upvoted: Type.Optional(Type.Boolean()),
  }),
  { ref: 'answers' },
)

export type Answers = Static<typeof AnswersSchema>

export const BadgesSchema = Type.Array(
  Type.Object({
    award_count: Type.Optional(Type.Integer()),
    badge_id: Type.Optional(Type.Integer()),
    badge_type: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    rank: Type.Optional(Type.String()),
    user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
  }),
  { ref: 'badges' },
)

export type Badges = Static<typeof BadgesSchema>

export const CommentsSchema = Type.Array(
  Type.Object({
    body: Type.Optional(Type.String()),
    body_markdown: Type.Optional(Type.String()),
    can_flag: Type.Optional(Type.Boolean()),
    comment_id: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    edited: Type.Optional(Type.Boolean()),
    link: Type.Optional(Type.String()),
    owner: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    reply_to_user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    score: Type.Optional(Type.Integer()),
    upvoted: Type.Optional(Type.Boolean()),
  }),
  { ref: 'comments' },
)

export type Comments = Static<typeof CommentsSchema>

export const CreatedCommentSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    body_markdown: Type.Optional(Type.String()),
    can_flag: Type.Optional(Type.Boolean()),
    comment_id: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    edited: Type.Optional(Type.Boolean()),
    link: Type.Optional(Type.String()),
    owner: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    reply_to_user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    score: Type.Optional(Type.Integer()),
    upvoted: Type.Optional(Type.Boolean()),
  },
  { ref: 'created_comment' },
)

export type CreatedComment = Static<typeof CreatedCommentSchema>

export const ErrorSchema = Type.Object(
  {
    error_id: Type.Optional(Type.Number()),
    error_message: Type.Optional(Type.String()),
    error_name: Type.Optional(Type.String()),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorsSchema = Type.Array(
  Type.Object({
    description: Type.Optional(Type.String()),
    error_id: Type.Optional(Type.Integer()),
    error_name: Type.Optional(Type.String()),
  }),
  { ref: 'errors' },
)

export type Errors = Static<typeof ErrorsSchema>

export const EventsSchema = Type.Array(
  Type.Object({
    creation_date: Type.Optional(Type.Integer()),
    event_type: Type.Optional(Type.String()),
    excerpt: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    'the id of the object (answer, comment, question, or user) the event describes': Type.Optional(
      Type.Integer(),
    ),
  }),
  { ref: 'events' },
)

export type Events = Static<typeof EventsSchema>

export const FiltersSchema = Type.Array(
  Type.Object({
    filter: Type.Optional(Type.String()),
    filter_type: Type.Optional(Type.String()),
    included_fields: Type.Optional(Type.Array(Type.Any())),
  }),
  { ref: 'filters' },
)

export type Filters = Static<typeof FiltersSchema>

export const InboxItemsSchema = Type.Array(
  Type.Object({
    answer_id: Type.Optional(Type.Integer()),
    body: Type.Optional(Type.String()),
    comment_id: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    is_unread: Type.Optional(Type.Boolean()),
    item_type: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    question_id: Type.Optional(Type.Integer()),
    site: Type.Optional(
      Type.Object({
        aliases: Type.Optional(Type.Array(Type.Any())),
        api_site_parameter: Type.Optional(Type.String()),
        audience: Type.Optional(Type.String()),
        closed_beta_date: Type.Optional(Type.Integer()),
        favicon_url: Type.Optional(Type.String()),
        high_resolution_icon_url: Type.Optional(Type.String()),
        icon_url: Type.Optional(Type.String()),
        launch_date: Type.Optional(Type.Integer()),
        logo_url: Type.Optional(Type.String()),
        markdown_extensions: Type.Optional(Type.Array(Type.Any())),
        name: Type.Optional(Type.String()),
        open_beta_date: Type.Optional(Type.Integer()),
        related_sites: Type.Optional(Type.Array(Type.Any())),
        site_state: Type.Optional(Type.String()),
        site_type: Type.Optional(Type.String()),
        site_url: Type.Optional(Type.String()),
        styling: Type.Optional(
          Type.Object({
            link_color: Type.Optional(Type.String()),
            tag_background_color: Type.Optional(Type.String()),
            tag_foreground_color: Type.Optional(Type.String()),
          }),
        ),
        twitter_account: Type.Optional(Type.String()),
      }),
    ),
    title: Type.Optional(Type.String()),
  }),
  { ref: 'inbox_items' },
)

export type InboxItems = Static<typeof InboxItemsSchema>

export const InfoObjectSchema = Type.Object(
  {
    answers_per_minute: Type.Optional(Type.Number()),
    api_revision: Type.Optional(Type.String()),
    badges_per_minute: Type.Optional(Type.Number()),
    new_active_users: Type.Optional(Type.Integer()),
    questions_per_minute: Type.Optional(Type.Number()),
    site: Type.Optional(
      Type.Object({
        aliases: Type.Optional(Type.Array(Type.Any())),
        api_site_parameter: Type.Optional(Type.String()),
        audience: Type.Optional(Type.String()),
        closed_beta_date: Type.Optional(Type.Integer()),
        favicon_url: Type.Optional(Type.String()),
        high_resolution_icon_url: Type.Optional(Type.String()),
        icon_url: Type.Optional(Type.String()),
        launch_date: Type.Optional(Type.Integer()),
        logo_url: Type.Optional(Type.String()),
        markdown_extensions: Type.Optional(Type.Array(Type.Any())),
        name: Type.Optional(Type.String()),
        open_beta_date: Type.Optional(Type.Integer()),
        related_sites: Type.Optional(Type.Array(Type.Any())),
        site_state: Type.Optional(Type.String()),
        site_type: Type.Optional(Type.String()),
        site_url: Type.Optional(Type.String()),
        styling: Type.Optional(
          Type.Object({
            link_color: Type.Optional(Type.String()),
            tag_background_color: Type.Optional(Type.String()),
            tag_foreground_color: Type.Optional(Type.String()),
          }),
        ),
        twitter_account: Type.Optional(Type.String()),
      }),
    ),
    total_accepted: Type.Optional(Type.Integer()),
    total_answers: Type.Optional(Type.Integer()),
    total_badges: Type.Optional(Type.Integer()),
    total_comments: Type.Optional(Type.Integer()),
    total_questions: Type.Optional(Type.Integer()),
    total_unanswered: Type.Optional(Type.Integer()),
    total_users: Type.Optional(Type.Integer()),
    total_votes: Type.Optional(Type.Integer()),
  },
  { ref: 'info_object' },
)

export type InfoObject = Static<typeof InfoObjectSchema>

export const NetworkUsersSchema = Type.Array(
  Type.Object({
    account_id: Type.Optional(Type.Integer()),
    answer_count: Type.Optional(Type.Integer()),
    badge_counts: Type.Optional(
      Type.Object({
        bronze: Type.Optional(Type.Integer()),
        gold: Type.Optional(Type.Integer()),
        silver: Type.Optional(Type.Integer()),
      }),
    ),
    creation_date: Type.Optional(Type.Integer()),
    last_access_date: Type.Optional(Type.Integer()),
    question_count: Type.Optional(Type.Integer()),
    reputation: Type.Optional(Type.Integer()),
    site_name: Type.Optional(Type.String()),
    site_url: Type.Optional(Type.String()),
    top_answers: Type.Optional(Type.Array(Type.Any())),
    top_questions: Type.Optional(Type.Array(Type.Any())),
    user_id: Type.Optional(Type.Integer()),
    user_type: Type.Optional(Type.String()),
  }),
  { ref: 'network_users' },
)

export type NetworkUsers = Static<typeof NetworkUsersSchema>

export const NotificationsSchema = Type.Array(
  Type.Object({
    body: Type.Optional(Type.String()),
    creation_date: Type.Optional(Type.Integer()),
    is_unread: Type.Optional(Type.Boolean()),
    notification_type: Type.Optional(Type.String()),
    post_id: Type.Optional(Type.Integer()),
    site: Type.Optional(
      Type.Object({
        aliases: Type.Optional(Type.Array(Type.Any())),
        api_site_parameter: Type.Optional(Type.String()),
        audience: Type.Optional(Type.String()),
        closed_beta_date: Type.Optional(Type.Integer()),
        favicon_url: Type.Optional(Type.String()),
        high_resolution_icon_url: Type.Optional(Type.String()),
        icon_url: Type.Optional(Type.String()),
        launch_date: Type.Optional(Type.Integer()),
        logo_url: Type.Optional(Type.String()),
        markdown_extensions: Type.Optional(Type.Array(Type.Any())),
        name: Type.Optional(Type.String()),
        open_beta_date: Type.Optional(Type.Integer()),
        related_sites: Type.Optional(Type.Array(Type.Any())),
        site_state: Type.Optional(Type.String()),
        site_type: Type.Optional(Type.String()),
        site_url: Type.Optional(Type.String()),
        styling: Type.Optional(
          Type.Object({
            link_color: Type.Optional(Type.String()),
            tag_background_color: Type.Optional(Type.String()),
            tag_foreground_color: Type.Optional(Type.String()),
          }),
        ),
        twitter_account: Type.Optional(Type.String()),
      }),
    ),
  }),
  { ref: 'notifications' },
)

export type Notifications = Static<typeof NotificationsSchema>

export const PostsSchema = Type.Array(
  Type.Object({
    body: Type.Optional(Type.String()),
    body_markdown: Type.Optional(Type.String()),
    comment_count: Type.Optional(Type.Integer()),
    comments: Type.Optional(Type.Array(Type.Any())),
    creation_date: Type.Optional(Type.Integer()),
    down_vote_count: Type.Optional(Type.Integer()),
    downvoted: Type.Optional(Type.Boolean()),
    last_activity_date: Type.Optional(Type.Integer()),
    last_edit_date: Type.Optional(Type.Integer()),
    last_editor: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    link: Type.Optional(Type.String()),
    owner: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    score: Type.Optional(Type.Integer()),
    share_link: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    up_vote_count: Type.Optional(Type.Integer()),
    upvoted: Type.Optional(Type.Boolean()),
  }),
  { ref: 'posts' },
)

export type Posts = Static<typeof PostsSchema>

export const PrivilegesSchema = Type.Array(
  Type.Object({
    description: Type.Optional(Type.String()),
    reputation: Type.Optional(Type.Integer()),
    short_description: Type.Optional(Type.String()),
  }),
  { ref: 'privileges' },
)

export type Privileges = Static<typeof PrivilegesSchema>

export const QuestionTimelineEventsSchema = Type.Array(
  Type.Object({
    comment_id: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    down_vote_count: Type.Optional(Type.Integer()),
    owner: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    post_id: Type.Optional(Type.Integer()),
    question_id: Type.Optional(Type.Integer()),
    revision_guid: Type.Optional(Type.String()),
    timeline_type: Type.Optional(Type.String()),
    up_vote_count: Type.Optional(Type.Integer()),
    user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
  }),
  { ref: 'question_timeline_events' },
)

export type QuestionTimelineEvents = Static<typeof QuestionTimelineEventsSchema>

export const QuestionsSchema = Type.Array(
  Type.Object({
    accepted_answer_id: Type.Optional(Type.Integer()),
    answer_count: Type.Optional(Type.Integer()),
    answers: Type.Optional(Type.Array(Type.Any())),
    body: Type.Optional(Type.String()),
    body_markdown: Type.Optional(Type.String()),
    bounty_amount: Type.Optional(Type.Integer()),
    bounty_closes_date: Type.Optional(Type.Integer()),
    bounty_user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    can_close: Type.Optional(Type.Boolean()),
    can_flag: Type.Optional(Type.Boolean()),
    close_vote_count: Type.Optional(Type.Integer()),
    closed_date: Type.Optional(Type.Integer()),
    closed_details: Type.Optional(
      Type.Object({
        by_users: Type.Optional(Type.Array(Type.Any())),
        description: Type.Optional(Type.String()),
        on_hold: Type.Optional(Type.Boolean()),
        original_questions: Type.Optional(Type.Array(Type.Any())),
        reason: Type.Optional(Type.String()),
      }),
    ),
    closed_reason: Type.Optional(Type.String()),
    comment_count: Type.Optional(Type.Integer()),
    comments: Type.Optional(Type.Array(Type.Any())),
    community_owned_date: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    delete_vote_count: Type.Optional(Type.Integer()),
    down_vote_count: Type.Optional(Type.Integer()),
    downvoted: Type.Optional(Type.Boolean()),
    favorite_count: Type.Optional(Type.Integer()),
    favorited: Type.Optional(Type.Boolean()),
    is_answered: Type.Optional(Type.Boolean()),
    last_activity_date: Type.Optional(Type.Integer()),
    last_edit_date: Type.Optional(Type.Integer()),
    last_editor: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    link: Type.Optional(Type.String()),
    locked_date: Type.Optional(Type.Integer()),
    migrated_from: Type.Optional(
      Type.Object({
        on_date: Type.Optional(Type.Integer()),
        other_site: Type.Optional(
          Type.Object({
            aliases: Type.Optional(Type.Array(Type.Any())),
            api_site_parameter: Type.Optional(Type.String()),
            audience: Type.Optional(Type.String()),
            closed_beta_date: Type.Optional(Type.Integer()),
            favicon_url: Type.Optional(Type.String()),
            high_resolution_icon_url: Type.Optional(Type.String()),
            icon_url: Type.Optional(Type.String()),
            launch_date: Type.Optional(Type.Integer()),
            logo_url: Type.Optional(Type.String()),
            markdown_extensions: Type.Optional(Type.Array(Type.Any())),
            name: Type.Optional(Type.String()),
            open_beta_date: Type.Optional(Type.Integer()),
            related_sites: Type.Optional(Type.Array(Type.Any())),
            site_state: Type.Optional(Type.String()),
            site_type: Type.Optional(Type.String()),
            site_url: Type.Optional(Type.String()),
            styling: Type.Optional(
              Type.Object({
                link_color: Type.Optional(Type.String()),
                tag_background_color: Type.Optional(Type.String()),
                tag_foreground_color: Type.Optional(Type.String()),
              }),
            ),
            twitter_account: Type.Optional(Type.String()),
          }),
        ),
        question_id: Type.Optional(Type.Integer()),
      }),
    ),
    migrated_to: Type.Optional(
      Type.Object({
        on_date: Type.Optional(Type.Integer()),
        other_site: Type.Optional(
          Type.Object({
            aliases: Type.Optional(Type.Array(Type.Any())),
            api_site_parameter: Type.Optional(Type.String()),
            audience: Type.Optional(Type.String()),
            closed_beta_date: Type.Optional(Type.Integer()),
            favicon_url: Type.Optional(Type.String()),
            high_resolution_icon_url: Type.Optional(Type.String()),
            icon_url: Type.Optional(Type.String()),
            launch_date: Type.Optional(Type.Integer()),
            logo_url: Type.Optional(Type.String()),
            markdown_extensions: Type.Optional(Type.Array(Type.Any())),
            name: Type.Optional(Type.String()),
            open_beta_date: Type.Optional(Type.Integer()),
            related_sites: Type.Optional(Type.Array(Type.Any())),
            site_state: Type.Optional(Type.String()),
            site_type: Type.Optional(Type.String()),
            site_url: Type.Optional(Type.String()),
            styling: Type.Optional(
              Type.Object({
                link_color: Type.Optional(Type.String()),
                tag_background_color: Type.Optional(Type.String()),
                tag_foreground_color: Type.Optional(Type.String()),
              }),
            ),
            twitter_account: Type.Optional(Type.String()),
          }),
        ),
        question_id: Type.Optional(Type.Integer()),
      }),
    ),
    notice: Type.Optional(
      Type.Object({
        body: Type.Optional(Type.String()),
        creation_date: Type.Optional(Type.Integer()),
        owner_user_id: Type.Optional(Type.Integer()),
      }),
    ),
    owner: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    protected_date: Type.Optional(Type.Integer()),
    question_id: Type.Optional(Type.Integer()),
    reopen_vote_count: Type.Optional(Type.Integer()),
    score: Type.Optional(Type.Integer()),
    share_link: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.Any())),
    title: Type.Optional(Type.String()),
    up_vote_count: Type.Optional(Type.Integer()),
    upvoted: Type.Optional(Type.Boolean()),
    view_count: Type.Optional(Type.Integer()),
  }),
  { ref: 'questions' },
)

export type Questions = Static<typeof QuestionsSchema>

export const ReputationChangesSchema = Type.Array(
  Type.Object({
    link: Type.Optional(Type.String()),
    on_date: Type.Optional(Type.Integer()),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    reputation_change: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
    vote_type: Type.Optional(Type.String()),
  }),
  { ref: 'reputation_changes' },
)

export type ReputationChanges = Static<typeof ReputationChangesSchema>

export const ReputationHistorySchema = Type.Array(
  Type.Object({
    creation_date: Type.Optional(Type.Integer()),
    post_id: Type.Optional(Type.Integer()),
    reputation_change: Type.Optional(Type.Integer()),
    reputation_history_type: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
  }),
  { ref: 'reputation_history' },
)

export type ReputationHistory = Static<typeof ReputationHistorySchema>

export const ReputationObjectsSchema = Type.Array(
  Type.Object({
    link: Type.Optional(Type.String()),
    on_date: Type.Optional(Type.Integer()),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    reputation_change: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
    vote_type: Type.Optional(Type.String()),
  }),
  { ref: 'reputation_objects' },
)

export type ReputationObjects = Static<typeof ReputationObjectsSchema>

export const RevisionsSchema = Type.Array(
  Type.Object({
    body: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String()),
    creation_date: Type.Optional(Type.Integer()),
    is_rollback: Type.Optional(Type.Boolean()),
    last_body: Type.Optional(Type.String()),
    last_tags: Type.Optional(Type.Array(Type.Any())),
    last_title: Type.Optional(Type.String()),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    revision_guid: Type.Optional(Type.String()),
    revision_number: Type.Optional(Type.Integer()),
    revision_type: Type.Optional(Type.String()),
    set_community_wiki: Type.Optional(Type.Boolean()),
    tags: Type.Optional(Type.Array(Type.Any())),
    title: Type.Optional(Type.String()),
    user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
  }),
  { ref: 'revisions' },
)

export type Revisions = Static<typeof RevisionsSchema>

export const SingleFilterSchema = Type.Object(
  {
    filter: Type.Optional(Type.String()),
    filter_type: Type.Optional(Type.String()),
    included_fields: Type.Optional(Type.Array(Type.Any())),
  },
  { ref: 'single_filter' },
)

export type SingleFilter = Static<typeof SingleFilterSchema>

export const SitesSchema = Type.Array(
  Type.Object({
    aliases: Type.Optional(Type.Array(Type.Any())),
    api_site_parameter: Type.Optional(Type.String()),
    audience: Type.Optional(Type.String()),
    closed_beta_date: Type.Optional(Type.Integer()),
    favicon_url: Type.Optional(Type.String()),
    high_resolution_icon_url: Type.Optional(Type.String()),
    icon_url: Type.Optional(Type.String()),
    launch_date: Type.Optional(Type.Integer()),
    logo_url: Type.Optional(Type.String()),
    markdown_extensions: Type.Optional(Type.Array(Type.Any())),
    name: Type.Optional(Type.String()),
    open_beta_date: Type.Optional(Type.Integer()),
    related_sites: Type.Optional(Type.Array(Type.Any())),
    site_state: Type.Optional(Type.String()),
    site_type: Type.Optional(Type.String()),
    site_url: Type.Optional(Type.String()),
    styling: Type.Optional(
      Type.Object({
        link_color: Type.Optional(Type.String()),
        tag_background_color: Type.Optional(Type.String()),
        tag_foreground_color: Type.Optional(Type.String()),
      }),
    ),
    twitter_account: Type.Optional(Type.String()),
  }),
  { ref: 'sites' },
)

export type Sites = Static<typeof SitesSchema>

export const SuggestedEditsSchema = Type.Array(
  Type.Object({
    approval_date: Type.Optional(Type.Integer()),
    body: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String()),
    creation_date: Type.Optional(Type.Integer()),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    proposing_user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    rejection_date: Type.Optional(Type.Integer()),
    suggested_edit_id: Type.Optional(Type.Integer()),
    tags: Type.Optional(Type.Array(Type.Any())),
    title: Type.Optional(Type.String()),
  }),
  { ref: 'suggested-edits' },
)

export type SuggestedEdits = Static<typeof SuggestedEditsSchema>

export const TagScoreObjectsSchema = Type.Array(
  Type.Object({
    post_count: Type.Optional(Type.Integer()),
    score: Type.Optional(Type.Integer()),
    user: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
  }),
  { ref: 'tag_score_objects' },
)

export type TagScoreObjects = Static<typeof TagScoreObjectsSchema>

export const TagSynonymsSchema = Type.Array(
  Type.Object({
    applied_count: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    from_tag: Type.Optional(Type.String()),
    last_applied_date: Type.Optional(Type.Integer()),
    to_tag: Type.Optional(Type.String()),
  }),
  { ref: 'tag_synonyms' },
)

export type TagSynonyms = Static<typeof TagSynonymsSchema>

export const TagWikisSchema = Type.Array(
  Type.Object({
    body: Type.Optional(Type.String()),
    body_last_edit_date: Type.Optional(Type.Integer()),
    excerpt: Type.Optional(Type.String()),
    excerpt_last_edit_date: Type.Optional(Type.Integer()),
    last_body_editor: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    last_excerpt_editor: Type.Optional(
      Type.Object({
        accept_rate: Type.Optional(Type.Integer()),
        badge_counts: Type.Optional(
          Type.Object({
            bronze: Type.Optional(Type.Integer()),
            gold: Type.Optional(Type.Integer()),
            silver: Type.Optional(Type.Integer()),
          }),
        ),
        display_name: Type.Optional(Type.String()),
        link: Type.Optional(Type.String()),
        profile_image: Type.Optional(Type.String()),
        reputation: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.Integer()),
        user_type: Type.Optional(Type.String()),
      }),
    ),
    tag_name: Type.Optional(Type.String()),
  }),
  { ref: 'tag_wikis' },
)

export type TagWikis = Static<typeof TagWikisSchema>

export const TagsSchema = Type.Array(
  Type.Object({
    count: Type.Optional(Type.Integer()),
    has_synonyms: Type.Optional(Type.Boolean()),
    is_moderator_only: Type.Optional(Type.Boolean()),
    is_required: Type.Optional(Type.Boolean()),
    last_activity_date: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    synonyms: Type.Optional(Type.Array(Type.Any())),
    user_id: Type.Optional(Type.Integer()),
  }),
  { ref: 'tags' },
)

export type Tags = Static<typeof TagsSchema>

export const TopTagObjectsSchema = Type.Array(
  Type.Object({
    answer_count: Type.Optional(Type.Integer()),
    answer_score: Type.Optional(Type.Integer()),
    question_count: Type.Optional(Type.Integer()),
    question_score: Type.Optional(Type.Integer()),
    tag_name: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
  }),
  { ref: 'top_tag_objects' },
)

export type TopTagObjects = Static<typeof TopTagObjectsSchema>

export const UserSchema = Type.Object(
  {
    about_me: Type.Optional(Type.String()),
    accept_rate: Type.Optional(Type.Integer()),
    account_id: Type.Optional(Type.Integer()),
    age: Type.Optional(Type.Integer()),
    answer_count: Type.Optional(Type.Integer()),
    badge_counts: Type.Optional(
      Type.Object({
        bronze: Type.Optional(Type.Integer()),
        gold: Type.Optional(Type.Integer()),
        silver: Type.Optional(Type.Integer()),
      }),
    ),
    creation_date: Type.Optional(Type.Integer()),
    display_name: Type.Optional(Type.String()),
    down_vote_count: Type.Optional(Type.Integer()),
    is_employee: Type.Optional(Type.Boolean()),
    last_access_date: Type.Optional(Type.Integer()),
    last_modified_date: Type.Optional(Type.Integer()),
    link: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String()),
    question_count: Type.Optional(Type.Integer()),
    reputation: Type.Optional(Type.Integer()),
    reputation_change_day: Type.Optional(Type.Integer()),
    reputation_change_month: Type.Optional(Type.Integer()),
    reputation_change_quarter: Type.Optional(Type.Integer()),
    reputation_change_week: Type.Optional(Type.Integer()),
    reputation_change_year: Type.Optional(Type.Integer()),
    timed_penalty_date: Type.Optional(Type.Integer()),
    up_vote_count: Type.Optional(Type.Integer()),
    user_id: Type.Optional(Type.Integer()),
    user_type: Type.Optional(Type.String()),
    view_count: Type.Optional(Type.Integer()),
    website_url: Type.Optional(Type.String()),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const UserTimelineObjectsSchema = Type.Array(
  Type.Object({
    badge_id: Type.Optional(Type.Integer()),
    comment_id: Type.Optional(Type.Integer()),
    creation_date: Type.Optional(Type.Integer()),
    detail: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    post_id: Type.Optional(Type.Integer()),
    post_type: Type.Optional(Type.String()),
    suggested_edit_id: Type.Optional(Type.Integer()),
    timeline_type: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
  }),
  { ref: 'user_timeline_objects' },
)

export type UserTimelineObjects = Static<typeof UserTimelineObjectsSchema>

export const UsersSchema = Type.Array(
  Type.Object({
    about_me: Type.Optional(Type.String()),
    accept_rate: Type.Optional(Type.Integer()),
    account_id: Type.Optional(Type.Integer()),
    age: Type.Optional(Type.Integer()),
    answer_count: Type.Optional(Type.Integer()),
    badge_counts: Type.Optional(
      Type.Object({
        bronze: Type.Optional(Type.Integer()),
        gold: Type.Optional(Type.Integer()),
        silver: Type.Optional(Type.Integer()),
      }),
    ),
    creation_date: Type.Optional(Type.Integer()),
    display_name: Type.Optional(Type.String()),
    down_vote_count: Type.Optional(Type.Integer()),
    is_employee: Type.Optional(Type.Boolean()),
    last_access_date: Type.Optional(Type.Integer()),
    last_modified_date: Type.Optional(Type.Integer()),
    link: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    profile_image: Type.Optional(Type.String()),
    question_count: Type.Optional(Type.Integer()),
    reputation: Type.Optional(Type.Integer()),
    reputation_change_day: Type.Optional(Type.Integer()),
    reputation_change_month: Type.Optional(Type.Integer()),
    reputation_change_quarter: Type.Optional(Type.Integer()),
    reputation_change_week: Type.Optional(Type.Integer()),
    reputation_change_year: Type.Optional(Type.Integer()),
    timed_penalty_date: Type.Optional(Type.Integer()),
    up_vote_count: Type.Optional(Type.Integer()),
    user_id: Type.Optional(Type.Integer()),
    user_type: Type.Optional(Type.String()),
    view_count: Type.Optional(Type.Integer()),
    website_url: Type.Optional(Type.String()),
  }),
  { ref: 'users' },
)

export type Users = Static<typeof UsersSchema>

export const WritePermissionsSchema = Type.Array(
  Type.Object({
    can_add: Type.Optional(Type.Boolean()),
    can_delete: Type.Optional(Type.Boolean()),
    can_edit: Type.Optional(Type.Boolean()),
    max_daily_actions: Type.Optional(Type.Integer()),
    min_seconds_between_actions: Type.Optional(Type.Integer()),
    object_type: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
  }),
  { ref: 'write_permissions' },
)

export type WritePermissions = Static<typeof WritePermissionsSchema>

export const Oauth20SecurityScheme = {
  description:
    "The Stack Exchange API offers user authentication via OAuth 2.0, specifically templated after Facebook's implementation. There are two flows, an explicit grant for server side applications and an implicit one for pure browser based ones.\n\n#The explicit OAuth 2.0 flow consists of the following steps:\n1. Send a user to https://stackexchange.com/oauth, with these query string parameters\n- client_id\n- scope\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these query string parameters\n- code\n- state - optional, only returned if provided in the first step\n4. POST (application/x-www-form-urlencoded) the following parameters to https://stackexchange.com/oauth/access_token\n- client_id\n- client_secret\n- code - from the previous step\n- redirect_uri - must be the same as the provided in the first step\nThis request is responded to with either an error (HTTP status code 400) or an access token of the form access_token=...&expires=1234. expires will only be set if scope does not include no_expiry, the use of which is strongly advised against unless your app truly needs perpetual access.\n\n#The implicit OAuth 2.0 flow consists of the following steps:\n\n1. Open a new window at https://stackexchange.com/oauth/dialog, with these query string parameters\n- client_id\n- scope (details)\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these parameters in the hash\n- access_token\n- expires - optional, only if scope doesn't contain no_expiry\nThe explicit flow should be used by server-side applications, with special care taken to never leak client_secret. Client side applications should use the implicit flow.\n\nOnce you have authenticated a user once, regardless of flow, subsequent re-authorizations will occur without requiring user action. Naturally, should a user revoke an applications permissions then further action will be required to re-authorize.\n\nApplications using the implicit flow can make use of our provided minimalistic Javascript SDK.\n\n#Scope\n\nWith an empty scope, authentication will only allow an application to identify a user via the /me method. In order to access other information, different scope values must be sent. Multiple values may be sent in scope by comma or space delimitting them.\n\n- read_inbox - access a user's global inbox\n- no_expiry - access_token's with this scope do not expire\n- write_access - perform write operations as a user 2.1\n- private_info - access full history of a user's private actions on the site 2.1\n\n#Desktop Applications\n\nDesktop applications cannot participate directly in OAuth 2.0 flows, however the embeddable browser controls available in most frameworks make it possible to work around this limitation.\n\nDesktop applications should use the implicit client-side flow, hosting the process within a browser control. For redirect_uri, a value of https://stackexchange.com/oauth/login_success should be used. Upon a successful authentication, access_token will be placed in the url hash as with a standard implicit authentication.\n\n#Usage\n\nAccess tokens can be passed (as access_token) to any method to grant applications an increased throttle quota. When passing an access token an app must pass its request key as well, if you don't have a request key you can obtain one by registering your application on Stack Apps (http://stackapps.com/users/login?returnurl=/apps/oauth/register).\n",
  flows: { implicit: { authorizationUrl: 'https://stackexchange.com/oauth', scopes: {} } },
  type: 'oauth2',
}
