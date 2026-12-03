import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTokensSchema = z.array(
  z.object({
    access_token: z.string().exactOptional(),
    account_id: z.int().exactOptional(),
    expires_on_date: z.int().exactOptional(),
    scope: z.array(z.any()).exactOptional(),
  }),
)

export type AccessTokens = z.infer<typeof AccessTokensSchema>

export const AccountMergeSchema = z.array(
  z.object({
    merge_date: z.int().exactOptional(),
    new_account_id: z.int().exactOptional(),
    old_account_id: z.int().exactOptional(),
  }),
)

export type AccountMerge = z.infer<typeof AccountMergeSchema>

export const AnswersSchema = z.array(
  z.object({
    accepted: z.boolean().exactOptional(),
    answer_id: z.int().exactOptional(),
    awarded_bounty_amount: z.int().exactOptional(),
    awarded_bounty_users: z.array(z.any()).exactOptional(),
    body: z.string().exactOptional(),
    body_markdown: z.string().exactOptional(),
    can_flag: z.boolean().exactOptional(),
    comment_count: z.int().exactOptional(),
    comments: z.array(z.any()).exactOptional(),
    community_owned_date: z.int().exactOptional(),
    creation_date: z.int().exactOptional(),
    down_vote_count: z.int().exactOptional(),
    downvoted: z.boolean().exactOptional(),
    is_accepted: z.boolean().exactOptional(),
    last_activity_date: z.int().exactOptional(),
    last_edit_date: z.int().exactOptional(),
    last_editor: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    locked_date: z.int().exactOptional(),
    owner: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    question_id: z.int().exactOptional(),
    score: z.int().exactOptional(),
    share_link: z.string().exactOptional(),
    tags: z.array(z.any()).exactOptional(),
    title: z.string().exactOptional(),
    up_vote_count: z.int().exactOptional(),
    upvoted: z.boolean().exactOptional(),
  }),
)

export type Answers = z.infer<typeof AnswersSchema>

export const BadgesSchema = z.array(
  z.object({
    award_count: z.int().exactOptional(),
    badge_id: z.int().exactOptional(),
    badge_type: z.string().exactOptional(),
    description: z.string().exactOptional(),
    link: z.string().exactOptional(),
    name: z.string().exactOptional(),
    rank: z.string().exactOptional(),
    user: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
)

export type Badges = z.infer<typeof BadgesSchema>

export const CommentsSchema = z.array(
  z.object({
    body: z.string().exactOptional(),
    body_markdown: z.string().exactOptional(),
    can_flag: z.boolean().exactOptional(),
    comment_id: z.int().exactOptional(),
    creation_date: z.int().exactOptional(),
    edited: z.boolean().exactOptional(),
    link: z.string().exactOptional(),
    owner: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    post_id: z.int().exactOptional(),
    post_type: z.string().exactOptional(),
    reply_to_user: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    score: z.int().exactOptional(),
    upvoted: z.boolean().exactOptional(),
  }),
)

export type Comments = z.infer<typeof CommentsSchema>

export const CreatedCommentSchema = z.object({
  body: z.string().exactOptional(),
  body_markdown: z.string().exactOptional(),
  can_flag: z.boolean().exactOptional(),
  comment_id: z.int().exactOptional(),
  creation_date: z.int().exactOptional(),
  edited: z.boolean().exactOptional(),
  link: z.string().exactOptional(),
  owner: z
    .object({
      accept_rate: z.int().exactOptional(),
      badge_counts: z
        .object({
          bronze: z.int().exactOptional(),
          gold: z.int().exactOptional(),
          silver: z.int().exactOptional(),
        })
        .exactOptional(),
      display_name: z.string().exactOptional(),
      link: z.string().exactOptional(),
      profile_image: z.string().exactOptional(),
      reputation: z.int().exactOptional(),
      user_id: z.int().exactOptional(),
      user_type: z.string().exactOptional(),
    })
    .exactOptional(),
  post_id: z.int().exactOptional(),
  post_type: z.string().exactOptional(),
  reply_to_user: z
    .object({
      accept_rate: z.int().exactOptional(),
      badge_counts: z
        .object({
          bronze: z.int().exactOptional(),
          gold: z.int().exactOptional(),
          silver: z.int().exactOptional(),
        })
        .exactOptional(),
      display_name: z.string().exactOptional(),
      link: z.string().exactOptional(),
      profile_image: z.string().exactOptional(),
      reputation: z.int().exactOptional(),
      user_id: z.int().exactOptional(),
      user_type: z.string().exactOptional(),
    })
    .exactOptional(),
  score: z.int().exactOptional(),
  upvoted: z.boolean().exactOptional(),
})

export type CreatedComment = z.infer<typeof CreatedCommentSchema>

export const ErrorSchema = z.object({
  error_id: z.number().exactOptional(),
  error_message: z.string().exactOptional(),
  error_name: z.string().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z.array(
  z.object({
    description: z.string().exactOptional(),
    error_id: z.int().exactOptional(),
    error_name: z.string().exactOptional(),
  }),
)

export type Errors = z.infer<typeof ErrorsSchema>

export const EventsSchema = z.array(
  z.object({
    creation_date: z.int().exactOptional(),
    event_type: z.string().exactOptional(),
    excerpt: z.string().exactOptional(),
    link: z.string().exactOptional(),
    'the id of the object (answer, comment, question, or user) the event describes': z
      .int()
      .exactOptional(),
  }),
)

export type Events = z.infer<typeof EventsSchema>

export const FiltersSchema = z.array(
  z.object({
    filter: z.string().exactOptional(),
    filter_type: z.string().exactOptional(),
    included_fields: z.array(z.any()).exactOptional(),
  }),
)

export type Filters = z.infer<typeof FiltersSchema>

export const InboxItemsSchema = z.array(
  z.object({
    answer_id: z.int().exactOptional(),
    body: z.string().exactOptional(),
    comment_id: z.int().exactOptional(),
    creation_date: z.int().exactOptional(),
    is_unread: z.boolean().exactOptional(),
    item_type: z.string().exactOptional(),
    link: z.string().exactOptional(),
    question_id: z.int().exactOptional(),
    site: z
      .object({
        aliases: z.array(z.any()).exactOptional(),
        api_site_parameter: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        closed_beta_date: z.int().exactOptional(),
        favicon_url: z.string().exactOptional(),
        high_resolution_icon_url: z.string().exactOptional(),
        icon_url: z.string().exactOptional(),
        launch_date: z.int().exactOptional(),
        logo_url: z.string().exactOptional(),
        markdown_extensions: z.array(z.any()).exactOptional(),
        name: z.string().exactOptional(),
        open_beta_date: z.int().exactOptional(),
        related_sites: z.array(z.any()).exactOptional(),
        site_state: z.string().exactOptional(),
        site_type: z.string().exactOptional(),
        site_url: z.string().exactOptional(),
        styling: z
          .object({
            link_color: z.string().exactOptional(),
            tag_background_color: z.string().exactOptional(),
            tag_foreground_color: z.string().exactOptional(),
          })
          .exactOptional(),
        twitter_account: z.string().exactOptional(),
      })
      .exactOptional(),
    title: z.string().exactOptional(),
  }),
)

export type InboxItems = z.infer<typeof InboxItemsSchema>

export const InfoObjectSchema = z.object({
  answers_per_minute: z.number().exactOptional(),
  api_revision: z.string().exactOptional(),
  badges_per_minute: z.number().exactOptional(),
  new_active_users: z.int().exactOptional(),
  questions_per_minute: z.number().exactOptional(),
  site: z
    .object({
      aliases: z.array(z.any()).exactOptional(),
      api_site_parameter: z.string().exactOptional(),
      audience: z.string().exactOptional(),
      closed_beta_date: z.int().exactOptional(),
      favicon_url: z.string().exactOptional(),
      high_resolution_icon_url: z.string().exactOptional(),
      icon_url: z.string().exactOptional(),
      launch_date: z.int().exactOptional(),
      logo_url: z.string().exactOptional(),
      markdown_extensions: z.array(z.any()).exactOptional(),
      name: z.string().exactOptional(),
      open_beta_date: z.int().exactOptional(),
      related_sites: z.array(z.any()).exactOptional(),
      site_state: z.string().exactOptional(),
      site_type: z.string().exactOptional(),
      site_url: z.string().exactOptional(),
      styling: z
        .object({
          link_color: z.string().exactOptional(),
          tag_background_color: z.string().exactOptional(),
          tag_foreground_color: z.string().exactOptional(),
        })
        .exactOptional(),
      twitter_account: z.string().exactOptional(),
    })
    .exactOptional(),
  total_accepted: z.int().exactOptional(),
  total_answers: z.int().exactOptional(),
  total_badges: z.int().exactOptional(),
  total_comments: z.int().exactOptional(),
  total_questions: z.int().exactOptional(),
  total_unanswered: z.int().exactOptional(),
  total_users: z.int().exactOptional(),
  total_votes: z.int().exactOptional(),
})

export type InfoObject = z.infer<typeof InfoObjectSchema>

export const NetworkUsersSchema = z.array(
  z.object({
    account_id: z.int().exactOptional(),
    answer_count: z.int().exactOptional(),
    badge_counts: z
      .object({
        bronze: z.int().exactOptional(),
        gold: z.int().exactOptional(),
        silver: z.int().exactOptional(),
      })
      .exactOptional(),
    creation_date: z.int().exactOptional(),
    last_access_date: z.int().exactOptional(),
    question_count: z.int().exactOptional(),
    reputation: z.int().exactOptional(),
    site_name: z.string().exactOptional(),
    site_url: z.string().exactOptional(),
    top_answers: z.array(z.any()).exactOptional(),
    top_questions: z.array(z.any()).exactOptional(),
    user_id: z.int().exactOptional(),
    user_type: z.string().exactOptional(),
  }),
)

export type NetworkUsers = z.infer<typeof NetworkUsersSchema>

export const NotificationsSchema = z.array(
  z.object({
    body: z.string().exactOptional(),
    creation_date: z.int().exactOptional(),
    is_unread: z.boolean().exactOptional(),
    notification_type: z.string().exactOptional(),
    post_id: z.int().exactOptional(),
    site: z
      .object({
        aliases: z.array(z.any()).exactOptional(),
        api_site_parameter: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        closed_beta_date: z.int().exactOptional(),
        favicon_url: z.string().exactOptional(),
        high_resolution_icon_url: z.string().exactOptional(),
        icon_url: z.string().exactOptional(),
        launch_date: z.int().exactOptional(),
        logo_url: z.string().exactOptional(),
        markdown_extensions: z.array(z.any()).exactOptional(),
        name: z.string().exactOptional(),
        open_beta_date: z.int().exactOptional(),
        related_sites: z.array(z.any()).exactOptional(),
        site_state: z.string().exactOptional(),
        site_type: z.string().exactOptional(),
        site_url: z.string().exactOptional(),
        styling: z
          .object({
            link_color: z.string().exactOptional(),
            tag_background_color: z.string().exactOptional(),
            tag_foreground_color: z.string().exactOptional(),
          })
          .exactOptional(),
        twitter_account: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
)

export type Notifications = z.infer<typeof NotificationsSchema>

export const PostsSchema = z.array(
  z.object({
    body: z.string().exactOptional(),
    body_markdown: z.string().exactOptional(),
    comment_count: z.int().exactOptional(),
    comments: z.array(z.any()).exactOptional(),
    creation_date: z.int().exactOptional(),
    down_vote_count: z.int().exactOptional(),
    downvoted: z.boolean().exactOptional(),
    last_activity_date: z.int().exactOptional(),
    last_edit_date: z.int().exactOptional(),
    last_editor: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    owner: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    post_id: z.int().exactOptional(),
    post_type: z.string().exactOptional(),
    score: z.int().exactOptional(),
    share_link: z.string().exactOptional(),
    title: z.string().exactOptional(),
    up_vote_count: z.int().exactOptional(),
    upvoted: z.boolean().exactOptional(),
  }),
)

export type Posts = z.infer<typeof PostsSchema>

export const PrivilegesSchema = z.array(
  z.object({
    description: z.string().exactOptional(),
    reputation: z.int().exactOptional(),
    short_description: z.string().exactOptional(),
  }),
)

export type Privileges = z.infer<typeof PrivilegesSchema>

export const QuestionTimelineEventsSchema = z.array(
  z.object({
    comment_id: z.int().exactOptional(),
    creation_date: z.int().exactOptional(),
    down_vote_count: z.int().exactOptional(),
    owner: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    post_id: z.int().exactOptional(),
    question_id: z.int().exactOptional(),
    revision_guid: z.string().exactOptional(),
    timeline_type: z.string().exactOptional(),
    up_vote_count: z.int().exactOptional(),
    user: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
)

export type QuestionTimelineEvents = z.infer<typeof QuestionTimelineEventsSchema>

export const QuestionsSchema = z.array(
  z.object({
    accepted_answer_id: z.int().exactOptional(),
    answer_count: z.int().exactOptional(),
    answers: z.array(z.any()).exactOptional(),
    body: z.string().exactOptional(),
    body_markdown: z.string().exactOptional(),
    bounty_amount: z.int().exactOptional(),
    bounty_closes_date: z.int().exactOptional(),
    bounty_user: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    can_close: z.boolean().exactOptional(),
    can_flag: z.boolean().exactOptional(),
    close_vote_count: z.int().exactOptional(),
    closed_date: z.int().exactOptional(),
    closed_details: z
      .object({
        by_users: z.array(z.any()).exactOptional(),
        description: z.string().exactOptional(),
        on_hold: z.boolean().exactOptional(),
        original_questions: z.array(z.any()).exactOptional(),
        reason: z.string().exactOptional(),
      })
      .exactOptional(),
    closed_reason: z.string().exactOptional(),
    comment_count: z.int().exactOptional(),
    comments: z.array(z.any()).exactOptional(),
    community_owned_date: z.int().exactOptional(),
    creation_date: z.int().exactOptional(),
    delete_vote_count: z.int().exactOptional(),
    down_vote_count: z.int().exactOptional(),
    downvoted: z.boolean().exactOptional(),
    favorite_count: z.int().exactOptional(),
    favorited: z.boolean().exactOptional(),
    is_answered: z.boolean().exactOptional(),
    last_activity_date: z.int().exactOptional(),
    last_edit_date: z.int().exactOptional(),
    last_editor: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    locked_date: z.int().exactOptional(),
    migrated_from: z
      .object({
        on_date: z.int().exactOptional(),
        other_site: z
          .object({
            aliases: z.array(z.any()).exactOptional(),
            api_site_parameter: z.string().exactOptional(),
            audience: z.string().exactOptional(),
            closed_beta_date: z.int().exactOptional(),
            favicon_url: z.string().exactOptional(),
            high_resolution_icon_url: z.string().exactOptional(),
            icon_url: z.string().exactOptional(),
            launch_date: z.int().exactOptional(),
            logo_url: z.string().exactOptional(),
            markdown_extensions: z.array(z.any()).exactOptional(),
            name: z.string().exactOptional(),
            open_beta_date: z.int().exactOptional(),
            related_sites: z.array(z.any()).exactOptional(),
            site_state: z.string().exactOptional(),
            site_type: z.string().exactOptional(),
            site_url: z.string().exactOptional(),
            styling: z
              .object({
                link_color: z.string().exactOptional(),
                tag_background_color: z.string().exactOptional(),
                tag_foreground_color: z.string().exactOptional(),
              })
              .exactOptional(),
            twitter_account: z.string().exactOptional(),
          })
          .exactOptional(),
        question_id: z.int().exactOptional(),
      })
      .exactOptional(),
    migrated_to: z
      .object({
        on_date: z.int().exactOptional(),
        other_site: z
          .object({
            aliases: z.array(z.any()).exactOptional(),
            api_site_parameter: z.string().exactOptional(),
            audience: z.string().exactOptional(),
            closed_beta_date: z.int().exactOptional(),
            favicon_url: z.string().exactOptional(),
            high_resolution_icon_url: z.string().exactOptional(),
            icon_url: z.string().exactOptional(),
            launch_date: z.int().exactOptional(),
            logo_url: z.string().exactOptional(),
            markdown_extensions: z.array(z.any()).exactOptional(),
            name: z.string().exactOptional(),
            open_beta_date: z.int().exactOptional(),
            related_sites: z.array(z.any()).exactOptional(),
            site_state: z.string().exactOptional(),
            site_type: z.string().exactOptional(),
            site_url: z.string().exactOptional(),
            styling: z
              .object({
                link_color: z.string().exactOptional(),
                tag_background_color: z.string().exactOptional(),
                tag_foreground_color: z.string().exactOptional(),
              })
              .exactOptional(),
            twitter_account: z.string().exactOptional(),
          })
          .exactOptional(),
        question_id: z.int().exactOptional(),
      })
      .exactOptional(),
    notice: z
      .object({
        body: z.string().exactOptional(),
        creation_date: z.int().exactOptional(),
        owner_user_id: z.int().exactOptional(),
      })
      .exactOptional(),
    owner: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    protected_date: z.int().exactOptional(),
    question_id: z.int().exactOptional(),
    reopen_vote_count: z.int().exactOptional(),
    score: z.int().exactOptional(),
    share_link: z.string().exactOptional(),
    tags: z.array(z.any()).exactOptional(),
    title: z.string().exactOptional(),
    up_vote_count: z.int().exactOptional(),
    upvoted: z.boolean().exactOptional(),
    view_count: z.int().exactOptional(),
  }),
)

export type Questions = z.infer<typeof QuestionsSchema>

export const ReputationChangesSchema = z.array(
  z.object({
    link: z.string().exactOptional(),
    on_date: z.int().exactOptional(),
    post_id: z.int().exactOptional(),
    post_type: z.string().exactOptional(),
    reputation_change: z.int().exactOptional(),
    title: z.string().exactOptional(),
    user_id: z.int().exactOptional(),
    vote_type: z.string().exactOptional(),
  }),
)

export type ReputationChanges = z.infer<typeof ReputationChangesSchema>

export const ReputationHistorySchema = z.array(
  z.object({
    creation_date: z.int().exactOptional(),
    post_id: z.int().exactOptional(),
    reputation_change: z.int().exactOptional(),
    reputation_history_type: z.string().exactOptional(),
    user_id: z.int().exactOptional(),
  }),
)

export type ReputationHistory = z.infer<typeof ReputationHistorySchema>

export const ReputationObjectsSchema = z.array(
  z.object({
    link: z.string().exactOptional(),
    on_date: z.int().exactOptional(),
    post_id: z.int().exactOptional(),
    post_type: z.string().exactOptional(),
    reputation_change: z.int().exactOptional(),
    title: z.string().exactOptional(),
    user_id: z.int().exactOptional(),
    vote_type: z.string().exactOptional(),
  }),
)

export type ReputationObjects = z.infer<typeof ReputationObjectsSchema>

export const RevisionsSchema = z.array(
  z.object({
    body: z.string().exactOptional(),
    comment: z.string().exactOptional(),
    creation_date: z.int().exactOptional(),
    is_rollback: z.boolean().exactOptional(),
    last_body: z.string().exactOptional(),
    last_tags: z.array(z.any()).exactOptional(),
    last_title: z.string().exactOptional(),
    post_id: z.int().exactOptional(),
    post_type: z.string().exactOptional(),
    revision_guid: z.string().exactOptional(),
    revision_number: z.int().exactOptional(),
    revision_type: z.string().exactOptional(),
    set_community_wiki: z.boolean().exactOptional(),
    tags: z.array(z.any()).exactOptional(),
    title: z.string().exactOptional(),
    user: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
)

export type Revisions = z.infer<typeof RevisionsSchema>

export const SingleFilterSchema = z.object({
  filter: z.string().exactOptional(),
  filter_type: z.string().exactOptional(),
  included_fields: z.array(z.any()).exactOptional(),
})

export type SingleFilter = z.infer<typeof SingleFilterSchema>

export const SitesSchema = z.array(
  z.object({
    aliases: z.array(z.any()).exactOptional(),
    api_site_parameter: z.string().exactOptional(),
    audience: z.string().exactOptional(),
    closed_beta_date: z.int().exactOptional(),
    favicon_url: z.string().exactOptional(),
    high_resolution_icon_url: z.string().exactOptional(),
    icon_url: z.string().exactOptional(),
    launch_date: z.int().exactOptional(),
    logo_url: z.string().exactOptional(),
    markdown_extensions: z.array(z.any()).exactOptional(),
    name: z.string().exactOptional(),
    open_beta_date: z.int().exactOptional(),
    related_sites: z.array(z.any()).exactOptional(),
    site_state: z.string().exactOptional(),
    site_type: z.string().exactOptional(),
    site_url: z.string().exactOptional(),
    styling: z
      .object({
        link_color: z.string().exactOptional(),
        tag_background_color: z.string().exactOptional(),
        tag_foreground_color: z.string().exactOptional(),
      })
      .exactOptional(),
    twitter_account: z.string().exactOptional(),
  }),
)

export type Sites = z.infer<typeof SitesSchema>

export const SuggestedEditsSchema = z.array(
  z.object({
    approval_date: z.int().exactOptional(),
    body: z.string().exactOptional(),
    comment: z.string().exactOptional(),
    creation_date: z.int().exactOptional(),
    post_id: z.int().exactOptional(),
    post_type: z.string().exactOptional(),
    proposing_user: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    rejection_date: z.int().exactOptional(),
    suggested_edit_id: z.int().exactOptional(),
    tags: z.array(z.any()).exactOptional(),
    title: z.string().exactOptional(),
  }),
)

export type SuggestedEdits = z.infer<typeof SuggestedEditsSchema>

export const TagScoreObjectsSchema = z.array(
  z.object({
    post_count: z.int().exactOptional(),
    score: z.int().exactOptional(),
    user: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
)

export type TagScoreObjects = z.infer<typeof TagScoreObjectsSchema>

export const TagSynonymsSchema = z.array(
  z.object({
    applied_count: z.int().exactOptional(),
    creation_date: z.int().exactOptional(),
    from_tag: z.string().exactOptional(),
    last_applied_date: z.int().exactOptional(),
    to_tag: z.string().exactOptional(),
  }),
)

export type TagSynonyms = z.infer<typeof TagSynonymsSchema>

export const TagWikisSchema = z.array(
  z.object({
    body: z.string().exactOptional(),
    body_last_edit_date: z.int().exactOptional(),
    excerpt: z.string().exactOptional(),
    excerpt_last_edit_date: z.int().exactOptional(),
    last_body_editor: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    last_excerpt_editor: z
      .object({
        accept_rate: z.int().exactOptional(),
        badge_counts: z
          .object({
            bronze: z.int().exactOptional(),
            gold: z.int().exactOptional(),
            silver: z.int().exactOptional(),
          })
          .exactOptional(),
        display_name: z.string().exactOptional(),
        link: z.string().exactOptional(),
        profile_image: z.string().exactOptional(),
        reputation: z.int().exactOptional(),
        user_id: z.int().exactOptional(),
        user_type: z.string().exactOptional(),
      })
      .exactOptional(),
    tag_name: z.string().exactOptional(),
  }),
)

export type TagWikis = z.infer<typeof TagWikisSchema>

export const TagsSchema = z.array(
  z.object({
    count: z.int().exactOptional(),
    has_synonyms: z.boolean().exactOptional(),
    is_moderator_only: z.boolean().exactOptional(),
    is_required: z.boolean().exactOptional(),
    last_activity_date: z.int().exactOptional(),
    name: z.string().exactOptional(),
    synonyms: z.array(z.any()).exactOptional(),
    user_id: z.int().exactOptional(),
  }),
)

export type Tags = z.infer<typeof TagsSchema>

export const TopTagObjectsSchema = z.array(
  z.object({
    answer_count: z.int().exactOptional(),
    answer_score: z.int().exactOptional(),
    question_count: z.int().exactOptional(),
    question_score: z.int().exactOptional(),
    tag_name: z.string().exactOptional(),
    user_id: z.int().exactOptional(),
  }),
)

export type TopTagObjects = z.infer<typeof TopTagObjectsSchema>

export const UserSchema = z.object({
  about_me: z.string().exactOptional(),
  accept_rate: z.int().exactOptional(),
  account_id: z.int().exactOptional(),
  age: z.int().exactOptional(),
  answer_count: z.int().exactOptional(),
  badge_counts: z
    .object({
      bronze: z.int().exactOptional(),
      gold: z.int().exactOptional(),
      silver: z.int().exactOptional(),
    })
    .exactOptional(),
  creation_date: z.int().exactOptional(),
  display_name: z.string().exactOptional(),
  down_vote_count: z.int().exactOptional(),
  is_employee: z.boolean().exactOptional(),
  last_access_date: z.int().exactOptional(),
  last_modified_date: z.int().exactOptional(),
  link: z.string().exactOptional(),
  location: z.string().exactOptional(),
  profile_image: z.string().exactOptional(),
  question_count: z.int().exactOptional(),
  reputation: z.int().exactOptional(),
  reputation_change_day: z.int().exactOptional(),
  reputation_change_month: z.int().exactOptional(),
  reputation_change_quarter: z.int().exactOptional(),
  reputation_change_week: z.int().exactOptional(),
  reputation_change_year: z.int().exactOptional(),
  timed_penalty_date: z.int().exactOptional(),
  up_vote_count: z.int().exactOptional(),
  user_id: z.int().exactOptional(),
  user_type: z.string().exactOptional(),
  view_count: z.int().exactOptional(),
  website_url: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserTimelineObjectsSchema = z.array(
  z.object({
    badge_id: z.int().exactOptional(),
    comment_id: z.int().exactOptional(),
    creation_date: z.int().exactOptional(),
    detail: z.string().exactOptional(),
    link: z.string().exactOptional(),
    post_id: z.int().exactOptional(),
    post_type: z.string().exactOptional(),
    suggested_edit_id: z.int().exactOptional(),
    timeline_type: z.string().exactOptional(),
    title: z.string().exactOptional(),
    user_id: z.int().exactOptional(),
  }),
)

export type UserTimelineObjects = z.infer<typeof UserTimelineObjectsSchema>

export const UsersSchema = z.array(
  z.object({
    about_me: z.string().exactOptional(),
    accept_rate: z.int().exactOptional(),
    account_id: z.int().exactOptional(),
    age: z.int().exactOptional(),
    answer_count: z.int().exactOptional(),
    badge_counts: z
      .object({
        bronze: z.int().exactOptional(),
        gold: z.int().exactOptional(),
        silver: z.int().exactOptional(),
      })
      .exactOptional(),
    creation_date: z.int().exactOptional(),
    display_name: z.string().exactOptional(),
    down_vote_count: z.int().exactOptional(),
    is_employee: z.boolean().exactOptional(),
    last_access_date: z.int().exactOptional(),
    last_modified_date: z.int().exactOptional(),
    link: z.string().exactOptional(),
    location: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
    question_count: z.int().exactOptional(),
    reputation: z.int().exactOptional(),
    reputation_change_day: z.int().exactOptional(),
    reputation_change_month: z.int().exactOptional(),
    reputation_change_quarter: z.int().exactOptional(),
    reputation_change_week: z.int().exactOptional(),
    reputation_change_year: z.int().exactOptional(),
    timed_penalty_date: z.int().exactOptional(),
    up_vote_count: z.int().exactOptional(),
    user_id: z.int().exactOptional(),
    user_type: z.string().exactOptional(),
    view_count: z.int().exactOptional(),
    website_url: z.string().exactOptional(),
  }),
)

export type Users = z.infer<typeof UsersSchema>

export const WritePermissionsSchema = z.array(
  z.object({
    can_add: z.boolean().exactOptional(),
    can_delete: z.boolean().exactOptional(),
    can_edit: z.boolean().exactOptional(),
    max_daily_actions: z.int().exactOptional(),
    min_seconds_between_actions: z.int().exactOptional(),
    object_type: z.string().exactOptional(),
    user_id: z.int().exactOptional(),
  }),
)

export type WritePermissions = z.infer<typeof WritePermissionsSchema>

export const Oauth20SecurityScheme = {
  description:
    "The Stack Exchange API offers user authentication via OAuth 2.0, specifically templated after Facebook's implementation. There are two flows, an explicit grant for server side applications and an implicit one for pure browser based ones.\n\n#The explicit OAuth 2.0 flow consists of the following steps:\n1. Send a user to https://stackexchange.com/oauth, with these query string parameters\n- client_id\n- scope\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these query string parameters\n- code\n- state - optional, only returned if provided in the first step\n4. POST (application/x-www-form-urlencoded) the following parameters to https://stackexchange.com/oauth/access_token\n- client_id\n- client_secret\n- code - from the previous step\n- redirect_uri - must be the same as the provided in the first step\nThis request is responded to with either an error (HTTP status code 400) or an access token of the form access_token=...&expires=1234. expires will only be set if scope does not include no_expiry, the use of which is strongly advised against unless your app truly needs perpetual access.\n\n#The implicit OAuth 2.0 flow consists of the following steps:\n\n1. Open a new window at https://stackexchange.com/oauth/dialog, with these query string parameters\n- client_id\n- scope (details)\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these parameters in the hash\n- access_token\n- expires - optional, only if scope doesn't contain no_expiry\nThe explicit flow should be used by server-side applications, with special care taken to never leak client_secret. Client side applications should use the implicit flow.\n\nOnce you have authenticated a user once, regardless of flow, subsequent re-authorizations will occur without requiring user action. Naturally, should a user revoke an applications permissions then further action will be required to re-authorize.\n\nApplications using the implicit flow can make use of our provided minimalistic Javascript SDK.\n\n#Scope\n\nWith an empty scope, authentication will only allow an application to identify a user via the /me method. In order to access other information, different scope values must be sent. Multiple values may be sent in scope by comma or space delimitting them.\n\n- read_inbox - access a user's global inbox\n- no_expiry - access_token's with this scope do not expire\n- write_access - perform write operations as a user 2.1\n- private_info - access full history of a user's private actions on the site 2.1\n\n#Desktop Applications\n\nDesktop applications cannot participate directly in OAuth 2.0 flows, however the embeddable browser controls available in most frameworks make it possible to work around this limitation.\n\nDesktop applications should use the implicit client-side flow, hosting the process within a browser control. For redirect_uri, a value of https://stackexchange.com/oauth/login_success should be used. Upon a successful authentication, access_token will be placed in the url hash as with a standard implicit authentication.\n\n#Usage\n\nAccess tokens can be passed (as access_token) to any method to grant applications an increased throttle quota. When passing an access token an app must pass its request key as well, if you don't have a request key you can obtain one by registering your application on Stack Apps (http://stackapps.com/users/login?returnurl=/apps/oauth/register).\n",
  flows: { implicit: { authorizationUrl: 'https://stackexchange.com/oauth', scopes: {} } },
  type: 'oauth2',
}

export const getAccessTokensAccessTokensHandler = defineHandler({
  param: z.object({ accessTokens: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getAccessTokensAccessTokensInvalidateHandler = defineHandler({
  param: z.object({ accessTokens: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getAnswersHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getAnswersIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getAnswersIdsCommentsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getAppsAccessTokensDeAuthenticateHandler = defineHandler({
  param: z.object({ accessTokens: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getBadgesHandler = defineHandler({
  query: z.object({
    inname: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['rank', 'name', 'type']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getBadgesNameHandler = defineHandler({
  query: z.object({
    inname: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['rank', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getBadgesRecipientsHandler = defineHandler({
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getBadgesTagsHandler = defineHandler({
  query: z.object({
    inname: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['rank', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getBadgesIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['rank', 'name', 'type']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getBadgesIdsRecipientsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getCommentsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getCommentsIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const postCommentsIdDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    preview: z.stringbool().exactOptional(),
  }),
})

export const postCommentsIdEditHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    body: z.string().exactOptional(),
    preview: z.stringbool().exactOptional(),
  }),
})

export const getErrorsHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getErrorsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getEventsHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getFiltersCreateHandler = defineHandler({
  query: z.object({
    base: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    include: z.string().exactOptional(),
    unsafe: z.stringbool().exactOptional(),
  }),
})

export const getFiltersFiltersHandler = defineHandler({ param: z.object({ filters: z.string() }) })

export const getInboxHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getInboxUnreadHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getInfoHandler = defineHandler({ query: z.object({ site: z.string() }) })

export const getMeHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['reputation', 'creation', 'name', 'modified']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeAnswersHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeAssociatedHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getMeBadgesHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['rank', 'name', 'type']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeCommentsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeCommentsToIdHandler = defineHandler({
  param: z.object({
    toId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeFavoritesHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes', 'added']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeInboxHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeInboxUnreadHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getMeMentionedHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeMergesHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getMeNotificationsHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeNotificationsUnreadHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMePrivilegesHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeQuestionsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeQuestionsFeaturedHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeQuestionsNoAnswersHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeQuestionsUnacceptedHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeQuestionsUnansweredHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeReputationHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeReputationHistoryHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeReputationHistoryFullHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeSuggestedEditsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'approval', 'rejection']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeTagsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['popular', 'activity', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeTagsTagsTopAnswersHandler = defineHandler({
  param: z.object({ tags: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeTagsTagsTopQuestionsHandler = defineHandler({
  param: z.object({ tags: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z
      .enum(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance'])
      .exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeTimelineHandler = defineHandler({
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeTopAnswerTagsHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeTopQuestionTagsHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getMeWritePermissionsHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getNotificationsHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getNotificationsUnreadHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getPostsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getPostsIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getPostsIdsCommentsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getPostsIdsRevisionsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getPostsIdsSuggestedEditsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'approval', 'rejection']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const postPostsIdCommentsAddHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    body: z.string().exactOptional(),
    preview: z.stringbool().exactOptional(),
  }),
})

export const getPrivilegesHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsHandler = defineHandler({
  query: z.object({
    tagged: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z
      .enum(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance'])
      .exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsFeaturedHandler = defineHandler({
  query: z.object({
    tagged: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsNoAnswersHandler = defineHandler({
  query: z.object({
    tagged: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsUnansweredHandler = defineHandler({
  query: z.object({
    tagged: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsIdsAnswersHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsIdsCommentsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsIdsLinkedHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes', 'rank']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsIdsRelatedHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes', 'rank']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getQuestionsIdsTimelineHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getRevisionsIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getSearchHandler = defineHandler({
  query: z.object({
    tagged: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    intitle: z.string().exactOptional(),
    nottagged: z.string().exactOptional(),
  }),
})

export const getSearchAdvancedHandler = defineHandler({
  query: z.object({
    tagged: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    accepted: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
    answers: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    body: z.string().exactOptional(),
    closed: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
    migrated: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
    notice: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
    nottagged: z.string().exactOptional(),
    q: z.string().exactOptional(),
    title: z.string().exactOptional(),
    url: z.string().exactOptional(),
    user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    views: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    wiki: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
  }),
})

export const getSimilarHandler = defineHandler({
  query: z.object({
    tagged: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    nottagged: z.string().exactOptional(),
    title: z.string().exactOptional(),
  }),
})

export const getSitesHandler = defineHandler({
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getSuggestedEditsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'approval', 'rejection']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getSuggestedEditsIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'approval', 'rejection']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsHandler = defineHandler({
  query: z.object({
    inname: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['popular', 'activity', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsModeratorOnlyHandler = defineHandler({
  query: z.object({
    inname: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['popular', 'activity', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsRequiredHandler = defineHandler({
  query: z.object({
    inname: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['popular', 'activity', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsSynonymsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'applied', 'activity']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsTagsFaqHandler = defineHandler({
  param: z.object({ tags: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsTagsInfoHandler = defineHandler({
  param: z.object({ tags: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['popular', 'activity', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsTagsRelatedHandler = defineHandler({
  param: z.object({ tags: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsTagsSynonymsHandler = defineHandler({
  param: z.object({ tags: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'applied', 'activity']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsTagsWikisHandler = defineHandler({
  param: z.object({ tags: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsTagTopAnswerersPeriodHandler = defineHandler({
  param: z.object({ tag: z.string(), period: z.enum(['all_time', 'month']) }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getTagsTagTopAskersPeriodHandler = defineHandler({
  param: z.object({ tag: z.string(), period: z.enum(['all_time', 'month']) }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    inname: z.string().exactOptional(),
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['reputation', 'creation', 'name', 'modified']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersModeratorsHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['reputation', 'creation', 'name', 'modified']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersModeratorsElectedHandler = defineHandler({
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['reputation', 'creation', 'name', 'modified']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['reputation', 'creation', 'name', 'modified']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsAnswersHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsAssociatedHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getUsersIdsBadgesHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['rank', 'name', 'type', 'awarded']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsCommentsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsCommentsToidHandler = defineHandler({
  param: z.object({
    ids: z.string(),
    toid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsFavoritesHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes', 'added']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsMentionedHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsMergesHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
  }),
})

export const getUsersIdsQuestionsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsQuestionsFeaturedHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsQuestionsNoAnswersHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsQuestionsUnacceptedHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsQuestionsUnansweredHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsReputationHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsReputationHistoryHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsSuggestedEditsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['creation', 'approval', 'rejection']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsTagsHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['popular', 'activity', 'name']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdsTimelineHandler = defineHandler({
  param: z.object({ ids: z.string() }),
  query: z.object({
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdInboxHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdInboxUnreadHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
    since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getUsersIdNotificationsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdNotificationsUnreadHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdPrivilegesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdReputationHistoryFullHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdTagsTagsTopAnswersHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    tags: z.string(),
  }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdTagsTagsTopQuestionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    tags: z.string(),
  }),
  query: z.object({
    order: z.enum(['desc', 'asc']).exactOptional(),
    max: z.string().exactOptional(),
    min: z.string().exactOptional(),
    sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
    fromdate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    todate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdTopAnswerTagsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdTopQuestionTagsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})

export const getUsersIdWritePermissionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    site: z.string(),
  }),
})
