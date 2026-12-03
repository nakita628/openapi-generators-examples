import * as v from 'valibot'

export const AccessTokensSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        access_token: v.string(),
        account_id: v.pipe(v.number(), v.integer()),
        expires_on_date: v.pipe(v.number(), v.integer()),
        scope: v.array(v.any()),
      }),
    ),
  ),
  v.metadata({ ref: 'access_tokens' }),
)

export type AccessTokens = v.InferOutput<typeof AccessTokensSchema>

export const AccountMergeSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        merge_date: v.pipe(v.number(), v.integer()),
        new_account_id: v.pipe(v.number(), v.integer()),
        old_account_id: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
  v.metadata({ ref: 'account_merge' }),
)

export type AccountMerge = v.InferOutput<typeof AccountMergeSchema>

export const AnswersSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'answers' }),
)

export type Answers = v.InferOutput<typeof AnswersSchema>

export const BadgesSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'badges' }),
)

export type Badges = v.InferOutput<typeof BadgesSchema>

export const CommentsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'comments' }),
)

export type Comments = v.InferOutput<typeof CommentsSchema>

export const CreatedCommentSchema = v.pipe(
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
  v.metadata({ ref: 'created_comment' }),
)

export type CreatedComment = v.InferOutput<typeof CreatedCommentSchema>

export const ErrorSchema = v.pipe(
  v.partial(v.object({ error_id: v.number(), error_message: v.string(), error_name: v.string() })),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        description: v.string(),
        error_id: v.pipe(v.number(), v.integer()),
        error_name: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'errors' }),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const EventsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'events' }),
)

export type Events = v.InferOutput<typeof EventsSchema>

export const FiltersSchema = v.pipe(
  v.array(
    v.partial(
      v.object({ filter: v.string(), filter_type: v.string(), included_fields: v.array(v.any()) }),
    ),
  ),
  v.metadata({ ref: 'filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const InboxItemsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'inbox_items' }),
)

export type InboxItems = v.InferOutput<typeof InboxItemsSchema>

export const InfoObjectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'info_object' }),
)

export type InfoObject = v.InferOutput<typeof InfoObjectSchema>

export const NetworkUsersSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'network_users' }),
)

export type NetworkUsers = v.InferOutput<typeof NetworkUsersSchema>

export const NotificationsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'notifications' }),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const PostsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'posts' }),
)

export type Posts = v.InferOutput<typeof PostsSchema>

export const PrivilegesSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        description: v.string(),
        reputation: v.pipe(v.number(), v.integer()),
        short_description: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'privileges' }),
)

export type Privileges = v.InferOutput<typeof PrivilegesSchema>

export const QuestionTimelineEventsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'question_timeline_events' }),
)

export type QuestionTimelineEvents = v.InferOutput<typeof QuestionTimelineEventsSchema>

export const QuestionsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'questions' }),
)

export type Questions = v.InferOutput<typeof QuestionsSchema>

export const ReputationChangesSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'reputation_changes' }),
)

export type ReputationChanges = v.InferOutput<typeof ReputationChangesSchema>

export const ReputationHistorySchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        creation_date: v.pipe(v.number(), v.integer()),
        post_id: v.pipe(v.number(), v.integer()),
        reputation_change: v.pipe(v.number(), v.integer()),
        reputation_history_type: v.string(),
        user_id: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
  v.metadata({ ref: 'reputation_history' }),
)

export type ReputationHistory = v.InferOutput<typeof ReputationHistorySchema>

export const ReputationObjectsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'reputation_objects' }),
)

export type ReputationObjects = v.InferOutput<typeof ReputationObjectsSchema>

export const RevisionsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'revisions' }),
)

export type Revisions = v.InferOutput<typeof RevisionsSchema>

export const SingleFilterSchema = v.pipe(
  v.partial(
    v.object({ filter: v.string(), filter_type: v.string(), included_fields: v.array(v.any()) }),
  ),
  v.metadata({ ref: 'single_filter' }),
)

export type SingleFilter = v.InferOutput<typeof SingleFilterSchema>

export const SitesSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'sites' }),
)

export type Sites = v.InferOutput<typeof SitesSchema>

export const SuggestedEditsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'suggested-edits' }),
)

export type SuggestedEdits = v.InferOutput<typeof SuggestedEditsSchema>

export const TagScoreObjectsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'tag_score_objects' }),
)

export type TagScoreObjects = v.InferOutput<typeof TagScoreObjectsSchema>

export const TagSynonymsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        applied_count: v.pipe(v.number(), v.integer()),
        creation_date: v.pipe(v.number(), v.integer()),
        from_tag: v.string(),
        last_applied_date: v.pipe(v.number(), v.integer()),
        to_tag: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'tag_synonyms' }),
)

export type TagSynonyms = v.InferOutput<typeof TagSynonymsSchema>

export const TagWikisSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'tag_wikis' }),
)

export type TagWikis = v.InferOutput<typeof TagWikisSchema>

export const TagsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const TopTagObjectsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'top_tag_objects' }),
)

export type TopTagObjects = v.InferOutput<typeof TopTagObjectsSchema>

export const UserSchema = v.pipe(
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
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserTimelineObjectsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'user_timeline_objects' }),
)

export type UserTimelineObjects = v.InferOutput<typeof UserTimelineObjectsSchema>

export const UsersSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'users' }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const WritePermissionsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'write_permissions' }),
)

export type WritePermissions = v.InferOutput<typeof WritePermissionsSchema>

export const Oauth20SecurityScheme = {
  description:
    "The Stack Exchange API offers user authentication via OAuth 2.0, specifically templated after Facebook's implementation. There are two flows, an explicit grant for server side applications and an implicit one for pure browser based ones.\n\n#The explicit OAuth 2.0 flow consists of the following steps:\n1. Send a user to https://stackexchange.com/oauth, with these query string parameters\n- client_id\n- scope\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these query string parameters\n- code\n- state - optional, only returned if provided in the first step\n4. POST (application/x-www-form-urlencoded) the following parameters to https://stackexchange.com/oauth/access_token\n- client_id\n- client_secret\n- code - from the previous step\n- redirect_uri - must be the same as the provided in the first step\nThis request is responded to with either an error (HTTP status code 400) or an access token of the form access_token=...&expires=1234. expires will only be set if scope does not include no_expiry, the use of which is strongly advised against unless your app truly needs perpetual access.\n\n#The implicit OAuth 2.0 flow consists of the following steps:\n\n1. Open a new window at https://stackexchange.com/oauth/dialog, with these query string parameters\n- client_id\n- scope (details)\n- redirect_uri - must be under an apps registered domain\n- state - optional\n2. The user approves your app\n3. The user is redirected to redirect_uri, with these parameters in the hash\n- access_token\n- expires - optional, only if scope doesn't contain no_expiry\nThe explicit flow should be used by server-side applications, with special care taken to never leak client_secret. Client side applications should use the implicit flow.\n\nOnce you have authenticated a user once, regardless of flow, subsequent re-authorizations will occur without requiring user action. Naturally, should a user revoke an applications permissions then further action will be required to re-authorize.\n\nApplications using the implicit flow can make use of our provided minimalistic Javascript SDK.\n\n#Scope\n\nWith an empty scope, authentication will only allow an application to identify a user via the /me method. In order to access other information, different scope values must be sent. Multiple values may be sent in scope by comma or space delimitting them.\n\n- read_inbox - access a user's global inbox\n- no_expiry - access_token's with this scope do not expire\n- write_access - perform write operations as a user 2.1\n- private_info - access full history of a user's private actions on the site 2.1\n\n#Desktop Applications\n\nDesktop applications cannot participate directly in OAuth 2.0 flows, however the embeddable browser controls available in most frameworks make it possible to work around this limitation.\n\nDesktop applications should use the implicit client-side flow, hosting the process within a browser control. For redirect_uri, a value of https://stackexchange.com/oauth/login_success should be used. Upon a successful authentication, access_token will be placed in the url hash as with a standard implicit authentication.\n\n#Usage\n\nAccess tokens can be passed (as access_token) to any method to grant applications an increased throttle quota. When passing an access token an app must pass its request key as well, if you don't have a request key you can obtain one by registering your application on Stack Apps (http://stackapps.com/users/login?returnurl=/apps/oauth/register).\n",
  flows: { implicit: { authorizationUrl: 'https://stackexchange.com/oauth', scopes: {} } },
  type: 'oauth2',
}
