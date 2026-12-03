import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessTokensSchema = v.array(
  v.partial(
    v.object({
      access_token: v.string(),
      account_id: v.pipe(v.number(), v.integer()),
      expires_on_date: v.pipe(v.number(), v.integer()),
      scope: v.array(v.any()),
    }),
  ),
)

export type AccessTokens = v.InferOutput<typeof AccessTokensSchema>

export const AccountMergeSchema = v.array(
  v.partial(
    v.object({
      merge_date: v.pipe(v.number(), v.integer()),
      new_account_id: v.pipe(v.number(), v.integer()),
      old_account_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type AccountMerge = v.InferOutput<typeof AccountMergeSchema>

export const AnswersSchema = v.array(
  v.partial(
    v.object({
      accepted: v.boolean(),
      answer_id: v.pipe(v.number(), v.integer()),
      awarded_bounty_amount: v.pipe(v.number(), v.integer()),
      awarded_bounty_users: v.array(v.any()),
      body: v.string(),
      body_markdown: v.string(),
      can_flag: v.boolean(),
      comment_count: v.pipe(v.number(), v.integer()),
      comments: v.array(v.any()),
      community_owned_date: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      downvoted: v.boolean(),
      is_accepted: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      last_edit_date: v.pipe(v.number(), v.integer()),
      last_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      link: v.string(),
      locked_date: v.pipe(v.number(), v.integer()),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      question_id: v.pipe(v.number(), v.integer()),
      score: v.pipe(v.number(), v.integer()),
      share_link: v.string(),
      tags: v.array(v.any()),
      title: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
    }),
  ),
)

export type Answers = v.InferOutput<typeof AnswersSchema>

export const BadgesSchema = v.array(
  v.partial(
    v.object({
      award_count: v.pipe(v.number(), v.integer()),
      badge_id: v.pipe(v.number(), v.integer()),
      badge_type: v.string(),
      description: v.string(),
      link: v.string(),
      name: v.string(),
      rank: v.string(),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type Badges = v.InferOutput<typeof BadgesSchema>

export const CommentsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      body_markdown: v.string(),
      can_flag: v.boolean(),
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      edited: v.boolean(),
      link: v.string(),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      reply_to_user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      score: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
    }),
  ),
)

export type Comments = v.InferOutput<typeof CommentsSchema>

export const CreatedCommentSchema = v.partial(
  v.object({
    body: v.string(),
    body_markdown: v.string(),
    can_flag: v.boolean(),
    comment_id: v.pipe(v.number(), v.integer()),
    creation_date: v.pipe(v.number(), v.integer()),
    edited: v.boolean(),
    link: v.string(),
    owner: v.partial(
      v.object({
        accept_rate: v.pipe(v.number(), v.integer()),
        badge_counts: v.partial(
          v.object({
            bronze: v.pipe(v.number(), v.integer()),
            gold: v.pipe(v.number(), v.integer()),
            silver: v.pipe(v.number(), v.integer()),
          }),
        ),
        display_name: v.string(),
        link: v.string(),
        profile_image: v.string(),
        reputation: v.pipe(v.number(), v.integer()),
        user_id: v.pipe(v.number(), v.integer()),
        user_type: v.string(),
      }),
    ),
    post_id: v.pipe(v.number(), v.integer()),
    post_type: v.string(),
    reply_to_user: v.partial(
      v.object({
        accept_rate: v.pipe(v.number(), v.integer()),
        badge_counts: v.partial(
          v.object({
            bronze: v.pipe(v.number(), v.integer()),
            gold: v.pipe(v.number(), v.integer()),
            silver: v.pipe(v.number(), v.integer()),
          }),
        ),
        display_name: v.string(),
        link: v.string(),
        profile_image: v.string(),
        reputation: v.pipe(v.number(), v.integer()),
        user_id: v.pipe(v.number(), v.integer()),
        user_type: v.string(),
      }),
    ),
    score: v.pipe(v.number(), v.integer()),
    upvoted: v.boolean(),
  }),
)

export type CreatedComment = v.InferOutput<typeof CreatedCommentSchema>

export const ErrorSchema = v.partial(
  v.object({ error_id: v.number(), error_message: v.string(), error_name: v.string() }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.array(
  v.partial(
    v.object({
      description: v.string(),
      error_id: v.pipe(v.number(), v.integer()),
      error_name: v.string(),
    }),
  ),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const EventsSchema = v.array(
  v.partial(
    v.object({
      creation_date: v.pipe(v.number(), v.integer()),
      event_type: v.string(),
      excerpt: v.string(),
      link: v.string(),
      'the id of the object (answer, comment, question, or user) the event describes': v.pipe(
        v.number(),
        v.integer(),
      ),
    }),
  ),
)

export type Events = v.InferOutput<typeof EventsSchema>

export const FiltersSchema = v.array(
  v.partial(
    v.object({ filter: v.string(), filter_type: v.string(), included_fields: v.array(v.any()) }),
  ),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const InboxItemsSchema = v.array(
  v.partial(
    v.object({
      answer_id: v.pipe(v.number(), v.integer()),
      body: v.string(),
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      is_unread: v.boolean(),
      item_type: v.string(),
      link: v.string(),
      question_id: v.pipe(v.number(), v.integer()),
      site: v.partial(
        v.object({
          aliases: v.array(v.any()),
          api_site_parameter: v.string(),
          audience: v.string(),
          closed_beta_date: v.pipe(v.number(), v.integer()),
          favicon_url: v.string(),
          high_resolution_icon_url: v.string(),
          icon_url: v.string(),
          launch_date: v.pipe(v.number(), v.integer()),
          logo_url: v.string(),
          markdown_extensions: v.array(v.any()),
          name: v.string(),
          open_beta_date: v.pipe(v.number(), v.integer()),
          related_sites: v.array(v.any()),
          site_state: v.string(),
          site_type: v.string(),
          site_url: v.string(),
          styling: v.partial(
            v.object({
              link_color: v.string(),
              tag_background_color: v.string(),
              tag_foreground_color: v.string(),
            }),
          ),
          twitter_account: v.string(),
        }),
      ),
      title: v.string(),
    }),
  ),
)

export type InboxItems = v.InferOutput<typeof InboxItemsSchema>

export const InfoObjectSchema = v.partial(
  v.object({
    answers_per_minute: v.number(),
    api_revision: v.string(),
    badges_per_minute: v.number(),
    new_active_users: v.pipe(v.number(), v.integer()),
    questions_per_minute: v.number(),
    site: v.partial(
      v.object({
        aliases: v.array(v.any()),
        api_site_parameter: v.string(),
        audience: v.string(),
        closed_beta_date: v.pipe(v.number(), v.integer()),
        favicon_url: v.string(),
        high_resolution_icon_url: v.string(),
        icon_url: v.string(),
        launch_date: v.pipe(v.number(), v.integer()),
        logo_url: v.string(),
        markdown_extensions: v.array(v.any()),
        name: v.string(),
        open_beta_date: v.pipe(v.number(), v.integer()),
        related_sites: v.array(v.any()),
        site_state: v.string(),
        site_type: v.string(),
        site_url: v.string(),
        styling: v.partial(
          v.object({
            link_color: v.string(),
            tag_background_color: v.string(),
            tag_foreground_color: v.string(),
          }),
        ),
        twitter_account: v.string(),
      }),
    ),
    total_accepted: v.pipe(v.number(), v.integer()),
    total_answers: v.pipe(v.number(), v.integer()),
    total_badges: v.pipe(v.number(), v.integer()),
    total_comments: v.pipe(v.number(), v.integer()),
    total_questions: v.pipe(v.number(), v.integer()),
    total_unanswered: v.pipe(v.number(), v.integer()),
    total_users: v.pipe(v.number(), v.integer()),
    total_votes: v.pipe(v.number(), v.integer()),
  }),
)

export type InfoObject = v.InferOutput<typeof InfoObjectSchema>

export const NetworkUsersSchema = v.array(
  v.partial(
    v.object({
      account_id: v.pipe(v.number(), v.integer()),
      answer_count: v.pipe(v.number(), v.integer()),
      badge_counts: v.partial(
        v.object({
          bronze: v.pipe(v.number(), v.integer()),
          gold: v.pipe(v.number(), v.integer()),
          silver: v.pipe(v.number(), v.integer()),
        }),
      ),
      creation_date: v.pipe(v.number(), v.integer()),
      last_access_date: v.pipe(v.number(), v.integer()),
      question_count: v.pipe(v.number(), v.integer()),
      reputation: v.pipe(v.number(), v.integer()),
      site_name: v.string(),
      site_url: v.string(),
      top_answers: v.array(v.any()),
      top_questions: v.array(v.any()),
      user_id: v.pipe(v.number(), v.integer()),
      user_type: v.string(),
    }),
  ),
)

export type NetworkUsers = v.InferOutput<typeof NetworkUsersSchema>

export const NotificationsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      creation_date: v.pipe(v.number(), v.integer()),
      is_unread: v.boolean(),
      notification_type: v.string(),
      post_id: v.pipe(v.number(), v.integer()),
      site: v.partial(
        v.object({
          aliases: v.array(v.any()),
          api_site_parameter: v.string(),
          audience: v.string(),
          closed_beta_date: v.pipe(v.number(), v.integer()),
          favicon_url: v.string(),
          high_resolution_icon_url: v.string(),
          icon_url: v.string(),
          launch_date: v.pipe(v.number(), v.integer()),
          logo_url: v.string(),
          markdown_extensions: v.array(v.any()),
          name: v.string(),
          open_beta_date: v.pipe(v.number(), v.integer()),
          related_sites: v.array(v.any()),
          site_state: v.string(),
          site_type: v.string(),
          site_url: v.string(),
          styling: v.partial(
            v.object({
              link_color: v.string(),
              tag_background_color: v.string(),
              tag_foreground_color: v.string(),
            }),
          ),
          twitter_account: v.string(),
        }),
      ),
    }),
  ),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const PostsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      body_markdown: v.string(),
      comment_count: v.pipe(v.number(), v.integer()),
      comments: v.array(v.any()),
      creation_date: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      downvoted: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      last_edit_date: v.pipe(v.number(), v.integer()),
      last_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      link: v.string(),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      score: v.pipe(v.number(), v.integer()),
      share_link: v.string(),
      title: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
    }),
  ),
)

export type Posts = v.InferOutput<typeof PostsSchema>

export const PrivilegesSchema = v.array(
  v.partial(
    v.object({
      description: v.string(),
      reputation: v.pipe(v.number(), v.integer()),
      short_description: v.string(),
    }),
  ),
)

export type Privileges = v.InferOutput<typeof PrivilegesSchema>

export const QuestionTimelineEventsSchema = v.array(
  v.partial(
    v.object({
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      post_id: v.pipe(v.number(), v.integer()),
      question_id: v.pipe(v.number(), v.integer()),
      revision_guid: v.string(),
      timeline_type: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type QuestionTimelineEvents = v.InferOutput<typeof QuestionTimelineEventsSchema>

export const QuestionsSchema = v.array(
  v.partial(
    v.object({
      accepted_answer_id: v.pipe(v.number(), v.integer()),
      answer_count: v.pipe(v.number(), v.integer()),
      answers: v.array(v.any()),
      body: v.string(),
      body_markdown: v.string(),
      bounty_amount: v.pipe(v.number(), v.integer()),
      bounty_closes_date: v.pipe(v.number(), v.integer()),
      bounty_user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      can_close: v.boolean(),
      can_flag: v.boolean(),
      close_vote_count: v.pipe(v.number(), v.integer()),
      closed_date: v.pipe(v.number(), v.integer()),
      closed_details: v.partial(
        v.object({
          by_users: v.array(v.any()),
          description: v.string(),
          on_hold: v.boolean(),
          original_questions: v.array(v.any()),
          reason: v.string(),
        }),
      ),
      closed_reason: v.string(),
      comment_count: v.pipe(v.number(), v.integer()),
      comments: v.array(v.any()),
      community_owned_date: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      delete_vote_count: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      downvoted: v.boolean(),
      favorite_count: v.pipe(v.number(), v.integer()),
      favorited: v.boolean(),
      is_answered: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      last_edit_date: v.pipe(v.number(), v.integer()),
      last_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      link: v.string(),
      locked_date: v.pipe(v.number(), v.integer()),
      migrated_from: v.partial(
        v.object({
          on_date: v.pipe(v.number(), v.integer()),
          other_site: v.partial(
            v.object({
              aliases: v.array(v.any()),
              api_site_parameter: v.string(),
              audience: v.string(),
              closed_beta_date: v.pipe(v.number(), v.integer()),
              favicon_url: v.string(),
              high_resolution_icon_url: v.string(),
              icon_url: v.string(),
              launch_date: v.pipe(v.number(), v.integer()),
              logo_url: v.string(),
              markdown_extensions: v.array(v.any()),
              name: v.string(),
              open_beta_date: v.pipe(v.number(), v.integer()),
              related_sites: v.array(v.any()),
              site_state: v.string(),
              site_type: v.string(),
              site_url: v.string(),
              styling: v.partial(
                v.object({
                  link_color: v.string(),
                  tag_background_color: v.string(),
                  tag_foreground_color: v.string(),
                }),
              ),
              twitter_account: v.string(),
            }),
          ),
          question_id: v.pipe(v.number(), v.integer()),
        }),
      ),
      migrated_to: v.partial(
        v.object({
          on_date: v.pipe(v.number(), v.integer()),
          other_site: v.partial(
            v.object({
              aliases: v.array(v.any()),
              api_site_parameter: v.string(),
              audience: v.string(),
              closed_beta_date: v.pipe(v.number(), v.integer()),
              favicon_url: v.string(),
              high_resolution_icon_url: v.string(),
              icon_url: v.string(),
              launch_date: v.pipe(v.number(), v.integer()),
              logo_url: v.string(),
              markdown_extensions: v.array(v.any()),
              name: v.string(),
              open_beta_date: v.pipe(v.number(), v.integer()),
              related_sites: v.array(v.any()),
              site_state: v.string(),
              site_type: v.string(),
              site_url: v.string(),
              styling: v.partial(
                v.object({
                  link_color: v.string(),
                  tag_background_color: v.string(),
                  tag_foreground_color: v.string(),
                }),
              ),
              twitter_account: v.string(),
            }),
          ),
          question_id: v.pipe(v.number(), v.integer()),
        }),
      ),
      notice: v.partial(
        v.object({
          body: v.string(),
          creation_date: v.pipe(v.number(), v.integer()),
          owner_user_id: v.pipe(v.number(), v.integer()),
        }),
      ),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      protected_date: v.pipe(v.number(), v.integer()),
      question_id: v.pipe(v.number(), v.integer()),
      reopen_vote_count: v.pipe(v.number(), v.integer()),
      score: v.pipe(v.number(), v.integer()),
      share_link: v.string(),
      tags: v.array(v.any()),
      title: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
      view_count: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type Questions = v.InferOutput<typeof QuestionsSchema>

export const ReputationChangesSchema = v.array(
  v.partial(
    v.object({
      link: v.string(),
      on_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      reputation_change: v.pipe(v.number(), v.integer()),
      title: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
      vote_type: v.string(),
    }),
  ),
)

export type ReputationChanges = v.InferOutput<typeof ReputationChangesSchema>

export const ReputationHistorySchema = v.array(
  v.partial(
    v.object({
      creation_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      reputation_change: v.pipe(v.number(), v.integer()),
      reputation_history_type: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type ReputationHistory = v.InferOutput<typeof ReputationHistorySchema>

export const ReputationObjectsSchema = v.array(
  v.partial(
    v.object({
      link: v.string(),
      on_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      reputation_change: v.pipe(v.number(), v.integer()),
      title: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
      vote_type: v.string(),
    }),
  ),
)

export type ReputationObjects = v.InferOutput<typeof ReputationObjectsSchema>

export const RevisionsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      comment: v.string(),
      creation_date: v.pipe(v.number(), v.integer()),
      is_rollback: v.boolean(),
      last_body: v.string(),
      last_tags: v.array(v.any()),
      last_title: v.string(),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      revision_guid: v.string(),
      revision_number: v.pipe(v.number(), v.integer()),
      revision_type: v.string(),
      set_community_wiki: v.boolean(),
      tags: v.array(v.any()),
      title: v.string(),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type Revisions = v.InferOutput<typeof RevisionsSchema>

export const SingleFilterSchema = v.partial(
  v.object({ filter: v.string(), filter_type: v.string(), included_fields: v.array(v.any()) }),
)

export type SingleFilter = v.InferOutput<typeof SingleFilterSchema>

export const SitesSchema = v.array(
  v.partial(
    v.object({
      aliases: v.array(v.any()),
      api_site_parameter: v.string(),
      audience: v.string(),
      closed_beta_date: v.pipe(v.number(), v.integer()),
      favicon_url: v.string(),
      high_resolution_icon_url: v.string(),
      icon_url: v.string(),
      launch_date: v.pipe(v.number(), v.integer()),
      logo_url: v.string(),
      markdown_extensions: v.array(v.any()),
      name: v.string(),
      open_beta_date: v.pipe(v.number(), v.integer()),
      related_sites: v.array(v.any()),
      site_state: v.string(),
      site_type: v.string(),
      site_url: v.string(),
      styling: v.partial(
        v.object({
          link_color: v.string(),
          tag_background_color: v.string(),
          tag_foreground_color: v.string(),
        }),
      ),
      twitter_account: v.string(),
    }),
  ),
)

export type Sites = v.InferOutput<typeof SitesSchema>

export const SuggestedEditsSchema = v.array(
  v.partial(
    v.object({
      approval_date: v.pipe(v.number(), v.integer()),
      body: v.string(),
      comment: v.string(),
      creation_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      proposing_user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      rejection_date: v.pipe(v.number(), v.integer()),
      suggested_edit_id: v.pipe(v.number(), v.integer()),
      tags: v.array(v.any()),
      title: v.string(),
    }),
  ),
)

export type SuggestedEdits = v.InferOutput<typeof SuggestedEditsSchema>

export const TagScoreObjectsSchema = v.array(
  v.partial(
    v.object({
      post_count: v.pipe(v.number(), v.integer()),
      score: v.pipe(v.number(), v.integer()),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type TagScoreObjects = v.InferOutput<typeof TagScoreObjectsSchema>

export const TagSynonymsSchema = v.array(
  v.partial(
    v.object({
      applied_count: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      from_tag: v.string(),
      last_applied_date: v.pipe(v.number(), v.integer()),
      to_tag: v.string(),
    }),
  ),
)

export type TagSynonyms = v.InferOutput<typeof TagSynonymsSchema>

export const TagWikisSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      body_last_edit_date: v.pipe(v.number(), v.integer()),
      excerpt: v.string(),
      excerpt_last_edit_date: v.pipe(v.number(), v.integer()),
      last_body_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      last_excerpt_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      tag_name: v.string(),
    }),
  ),
)

export type TagWikis = v.InferOutput<typeof TagWikisSchema>

export const TagsSchema = v.array(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      has_synonyms: v.boolean(),
      is_moderator_only: v.boolean(),
      is_required: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      name: v.string(),
      synonyms: v.array(v.any()),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const TopTagObjectsSchema = v.array(
  v.partial(
    v.object({
      answer_count: v.pipe(v.number(), v.integer()),
      answer_score: v.pipe(v.number(), v.integer()),
      question_count: v.pipe(v.number(), v.integer()),
      question_score: v.pipe(v.number(), v.integer()),
      tag_name: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type TopTagObjects = v.InferOutput<typeof TopTagObjectsSchema>

export const UserSchema = v.partial(
  v.object({
    about_me: v.string(),
    accept_rate: v.pipe(v.number(), v.integer()),
    account_id: v.pipe(v.number(), v.integer()),
    age: v.pipe(v.number(), v.integer()),
    answer_count: v.pipe(v.number(), v.integer()),
    badge_counts: v.partial(
      v.object({
        bronze: v.pipe(v.number(), v.integer()),
        gold: v.pipe(v.number(), v.integer()),
        silver: v.pipe(v.number(), v.integer()),
      }),
    ),
    creation_date: v.pipe(v.number(), v.integer()),
    display_name: v.string(),
    down_vote_count: v.pipe(v.number(), v.integer()),
    is_employee: v.boolean(),
    last_access_date: v.pipe(v.number(), v.integer()),
    last_modified_date: v.pipe(v.number(), v.integer()),
    link: v.string(),
    location: v.string(),
    profile_image: v.string(),
    question_count: v.pipe(v.number(), v.integer()),
    reputation: v.pipe(v.number(), v.integer()),
    reputation_change_day: v.pipe(v.number(), v.integer()),
    reputation_change_month: v.pipe(v.number(), v.integer()),
    reputation_change_quarter: v.pipe(v.number(), v.integer()),
    reputation_change_week: v.pipe(v.number(), v.integer()),
    reputation_change_year: v.pipe(v.number(), v.integer()),
    timed_penalty_date: v.pipe(v.number(), v.integer()),
    up_vote_count: v.pipe(v.number(), v.integer()),
    user_id: v.pipe(v.number(), v.integer()),
    user_type: v.string(),
    view_count: v.pipe(v.number(), v.integer()),
    website_url: v.string(),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserTimelineObjectsSchema = v.array(
  v.partial(
    v.object({
      badge_id: v.pipe(v.number(), v.integer()),
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      detail: v.string(),
      link: v.string(),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      suggested_edit_id: v.pipe(v.number(), v.integer()),
      timeline_type: v.string(),
      title: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type UserTimelineObjects = v.InferOutput<typeof UserTimelineObjectsSchema>

export const UsersSchema = v.array(
  v.partial(
    v.object({
      about_me: v.string(),
      accept_rate: v.pipe(v.number(), v.integer()),
      account_id: v.pipe(v.number(), v.integer()),
      age: v.pipe(v.number(), v.integer()),
      answer_count: v.pipe(v.number(), v.integer()),
      badge_counts: v.partial(
        v.object({
          bronze: v.pipe(v.number(), v.integer()),
          gold: v.pipe(v.number(), v.integer()),
          silver: v.pipe(v.number(), v.integer()),
        }),
      ),
      creation_date: v.pipe(v.number(), v.integer()),
      display_name: v.string(),
      down_vote_count: v.pipe(v.number(), v.integer()),
      is_employee: v.boolean(),
      last_access_date: v.pipe(v.number(), v.integer()),
      last_modified_date: v.pipe(v.number(), v.integer()),
      link: v.string(),
      location: v.string(),
      profile_image: v.string(),
      question_count: v.pipe(v.number(), v.integer()),
      reputation: v.pipe(v.number(), v.integer()),
      reputation_change_day: v.pipe(v.number(), v.integer()),
      reputation_change_month: v.pipe(v.number(), v.integer()),
      reputation_change_quarter: v.pipe(v.number(), v.integer()),
      reputation_change_week: v.pipe(v.number(), v.integer()),
      reputation_change_year: v.pipe(v.number(), v.integer()),
      timed_penalty_date: v.pipe(v.number(), v.integer()),
      up_vote_count: v.pipe(v.number(), v.integer()),
      user_id: v.pipe(v.number(), v.integer()),
      user_type: v.string(),
      view_count: v.pipe(v.number(), v.integer()),
      website_url: v.string(),
    }),
  ),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const WritePermissionsSchema = v.array(
  v.partial(
    v.object({
      can_add: v.boolean(),
      can_delete: v.boolean(),
      can_edit: v.boolean(),
      max_daily_actions: v.pipe(v.number(), v.integer()),
      min_seconds_between_actions: v.pipe(v.number(), v.integer()),
      object_type: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type WritePermissions = v.InferOutput<typeof WritePermissionsSchema>

export const Oauth20SecurityScheme = {
  description:
    "The Stack Exchange API offers user authentication via OAuth 2.0, specifically templated after Facebook's implementation. There are two flows, an explicit grant for server side applications and an implicit one for pure browser based ones.\n\n#The explicit OAuth 2.0 flow consists of the following steps:\n1. Send a user to https://stackexchange.com/oauth, with these query string parameters\n- client_id\n- scope\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these query string parameters\n- code\n- state - optional, only returned if provided in the first step\n4. POST (application/x-www-form-urlencoded) the following parameters to https://stackexchange.com/oauth/access_token\n- client_id\n- client_secret\n- code - from the previous step\n- redirect_uri - must be the same as the provided in the first step\nThis request is responded to with either an error (HTTP status code 400) or an access token of the form access_token=...&expires=1234. expires will only be set if scope does not include no_expiry, the use of which is strongly advised against unless your app truly needs perpetual access.\n\n#The implicit OAuth 2.0 flow consists of the following steps:\n\n1. Open a new window at https://stackexchange.com/oauth/dialog, with these query string parameters\n- client_id\n- scope (details)\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these parameters in the hash\n- access_token\n- expires - optional, only if scope doesn't contain no_expiry\nThe explicit flow should be used by server-side applications, with special care taken to never leak client_secret. Client side applications should use the implicit flow.\n\nOnce you have authenticated a user once, regardless of flow, subsequent re-authorizations will occur without requiring user action. Naturally, should a user revoke an applications permissions then further action will be required to re-authorize.\n\nApplications using the implicit flow can make use of our provided minimalistic Javascript SDK.\n\n#Scope\n\nWith an empty scope, authentication will only allow an application to identify a user via the /me method. In order to access other information, different scope values must be sent. Multiple values may be sent in scope by comma or space delimitting them.\n\n- read_inbox - access a user's global inbox\n- no_expiry - access_token's with this scope do not expire\n- write_access - perform write operations as a user 2.1\n- private_info - access full history of a user's private actions on the site 2.1\n\n#Desktop Applications\n\nDesktop applications cannot participate directly in OAuth 2.0 flows, however the embeddable browser controls available in most frameworks make it possible to work around this limitation.\n\nDesktop applications should use the implicit client-side flow, hosting the process within a browser control. For redirect_uri, a value of https://stackexchange.com/oauth/login_success should be used. Upon a successful authentication, access_token will be placed in the url hash as with a standard implicit authentication.\n\n#Usage\n\nAccess tokens can be passed (as access_token) to any method to grant applications an increased throttle quota. When passing an access token an app must pass its request key as well, if you don't have a request key you can obtain one by registering your application on Stack Apps (http://stackapps.com/users/login?returnurl=/apps/oauth/register).\n",
  flows: { implicit: { authorizationUrl: 'https://stackexchange.com/oauth', scopes: {} } },
  type: 'oauth2',
}

export const getAccessTokensAccessTokensHandler = defineHandler({
  param: v.object({ accessTokens: v.string() }),
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getAccessTokensAccessTokensInvalidateHandler = defineHandler({
  param: v.object({ accessTokens: v.string() }),
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getAnswersHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getAnswersIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getAnswersIdsCommentsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getAppsAccessTokensDeAuthenticateHandler = defineHandler({
  param: v.object({ accessTokens: v.string() }),
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getBadgesHandler = defineHandler({
  query: v.object({
    inname: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['rank', 'name', 'type'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getBadgesNameHandler = defineHandler({
  query: v.object({
    inname: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['rank', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getBadgesRecipientsHandler = defineHandler({
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getBadgesTagsHandler = defineHandler({
  query: v.object({
    inname: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['rank', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getBadgesIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['rank', 'name', 'type'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getBadgesIdsRecipientsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getCommentsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getCommentsIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const postCommentsIdDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    preview: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postCommentsIdEditHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    body: v.optional(v.string()),
    preview: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getErrorsHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getErrorsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getEventsHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getFiltersCreateHandler = defineHandler({
  query: v.partial(
    v.object({
      base: v.string(),
      exclude: v.string(),
      include: v.string(),
      unsafe: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getFiltersFiltersHandler = defineHandler({ param: v.object({ filters: v.string() }) })

export const getInboxHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getInboxUnreadHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getInfoHandler = defineHandler({ query: v.object({ site: v.string() }) })

export const getMeHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['reputation', 'creation', 'name', 'modified'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeAnswersHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeAssociatedHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getMeBadgesHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['rank', 'name', 'type'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeCommentsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeCommentsToIdHandler = defineHandler({
  param: v.object({
    toId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeFavoritesHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'added'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeInboxHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeInboxUnreadHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getMeMentionedHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeMergesHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getMeNotificationsHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeNotificationsUnreadHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMePrivilegesHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeQuestionsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeQuestionsFeaturedHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeQuestionsNoAnswersHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeQuestionsUnacceptedHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeQuestionsUnansweredHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeReputationHandler = defineHandler({
  query: v.object({
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeReputationHistoryHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeReputationHistoryFullHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeSuggestedEditsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'approval', 'rejection'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeTagsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['popular', 'activity', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeTagsTagsTopAnswersHandler = defineHandler({
  param: v.object({ tags: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeTagsTagsTopQuestionsHandler = defineHandler({
  param: v.object({ tags: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(
      v.picklist(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance']),
    ),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeTimelineHandler = defineHandler({
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeTopAnswerTagsHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeTopQuestionTagsHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getMeWritePermissionsHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getNotificationsUnreadHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getPostsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getPostsIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getPostsIdsCommentsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getPostsIdsRevisionsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getPostsIdsSuggestedEditsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'approval', 'rejection'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const postPostsIdCommentsAddHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    body: v.optional(v.string()),
    preview: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getPrivilegesHandler = defineHandler({
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsHandler = defineHandler({
  query: v.object({
    tagged: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(
      v.picklist(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance']),
    ),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsFeaturedHandler = defineHandler({
  query: v.object({
    tagged: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsNoAnswersHandler = defineHandler({
  query: v.object({
    tagged: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsUnansweredHandler = defineHandler({
  query: v.object({
    tagged: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsIdsAnswersHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsIdsCommentsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsIdsLinkedHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'rank'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsIdsRelatedHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'rank'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getQuestionsIdsTimelineHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getRevisionsIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getSearchHandler = defineHandler({
  query: v.object({
    tagged: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'relevance'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    intitle: v.optional(v.string()),
    nottagged: v.optional(v.string()),
  }),
})

export const getSearchAdvancedHandler = defineHandler({
  query: v.object({
    tagged: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'relevance'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    accepted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    ),
    answers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    body: v.optional(v.string()),
    closed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    ),
    migrated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    ),
    notice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    ),
    nottagged: v.optional(v.string()),
    q: v.optional(v.string()),
    title: v.optional(v.string()),
    url: v.optional(v.string()),
    user: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    views: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    wiki: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    ),
  }),
})

export const getSimilarHandler = defineHandler({
  query: v.object({
    tagged: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'relevance'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    nottagged: v.optional(v.string()),
    title: v.optional(v.string()),
  }),
})

export const getSitesHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getSuggestedEditsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'approval', 'rejection'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getSuggestedEditsIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'approval', 'rejection'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsHandler = defineHandler({
  query: v.object({
    inname: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['popular', 'activity', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsModeratorOnlyHandler = defineHandler({
  query: v.object({
    inname: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['popular', 'activity', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsRequiredHandler = defineHandler({
  query: v.object({
    inname: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['popular', 'activity', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsSynonymsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'applied', 'activity'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsTagsFaqHandler = defineHandler({
  param: v.object({ tags: v.string() }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsTagsInfoHandler = defineHandler({
  param: v.object({ tags: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['popular', 'activity', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsTagsRelatedHandler = defineHandler({
  param: v.object({ tags: v.string() }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsTagsSynonymsHandler = defineHandler({
  param: v.object({ tags: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'applied', 'activity'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsTagsWikisHandler = defineHandler({
  param: v.object({ tags: v.string() }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsTagTopAnswerersPeriodHandler = defineHandler({
  param: v.object({ tag: v.string(), period: v.picklist(['all_time', 'month']) }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getTagsTagTopAskersPeriodHandler = defineHandler({
  param: v.object({ tag: v.string(), period: v.picklist(['all_time', 'month']) }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersHandler = defineHandler({
  query: v.object({
    inname: v.optional(v.string()),
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['reputation', 'creation', 'name', 'modified'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersModeratorsHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['reputation', 'creation', 'name', 'modified'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersModeratorsElectedHandler = defineHandler({
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['reputation', 'creation', 'name', 'modified'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['reputation', 'creation', 'name', 'modified'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsAnswersHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsAssociatedHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getUsersIdsBadgesHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['rank', 'name', 'type', 'awarded'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsCommentsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsCommentsToidHandler = defineHandler({
  param: v.object({
    ids: v.string(),
    toid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsFavoritesHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'added'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsMentionedHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsMergesHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      callback: v.string(),
    }),
  ),
})

export const getUsersIdsQuestionsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsQuestionsFeaturedHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsQuestionsNoAnswersHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsQuestionsUnacceptedHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsQuestionsUnansweredHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsReputationHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsReputationHistoryHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsSuggestedEditsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['creation', 'approval', 'rejection'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsTagsHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['popular', 'activity', 'name'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdsTimelineHandler = defineHandler({
  param: v.object({ ids: v.string() }),
  query: v.object({
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdInboxHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdInboxUnreadHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getUsersIdNotificationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdNotificationsUnreadHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdPrivilegesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdReputationHistoryFullHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdTagsTagsTopAnswersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    tags: v.string(),
  }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdTagsTagsTopQuestionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    tags: v.string(),
  }),
  query: v.object({
    order: v.optional(v.picklist(['desc', 'asc'])),
    max: v.optional(v.string()),
    min: v.optional(v.string()),
    sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
    fromdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    todate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdTopAnswerTagsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdTopQuestionTagsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})

export const getUsersIdWritePermissionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filter: v.optional(v.string()),
    callback: v.optional(v.string()),
    site: v.string(),
  }),
})
