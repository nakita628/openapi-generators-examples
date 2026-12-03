import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const postsJsonRouter = t.router({
  getPostsJson: t.procedure
    .input(type({ 'before?': 'string' }))
    .output(
      type({
        'latest_posts?': type(
          type({
            'actions_summary?': type(
              type({ 'can_act?': 'boolean', 'id?': 'number.integer' }),
            ).array(),
            'admin?': 'boolean',
            'avatar_template?': 'string',
            'can_delete?': 'boolean',
            'can_edit?': 'boolean',
            'can_recover?': 'boolean',
            'can_view_edit_history?': 'boolean',
            'can_wiki?': 'boolean',
            'category_id?': 'number.integer',
            'cooked?': 'string',
            'created_at?': 'string',
            'deleted_at?': 'string | null',
            'display_username?': 'string',
            'edit_reason?': 'string | null',
            'flair_bg_color?': 'string | null',
            'flair_color?': 'string | null',
            'flair_name?': 'string | null',
            'flair_url?': 'string | null',
            'hidden?': 'boolean',
            'id?': 'number.integer',
            'incoming_link_count?': 'number.integer',
            'moderator?': 'boolean',
            'name?': 'string',
            'post_number?': 'number.integer',
            'post_type?': 'number.integer',
            'primary_group_name?': 'string | null',
            'quote_count?': 'number.integer',
            'raw?': 'string',
            'readers_count?': 'number.integer',
            'reads?': 'number.integer',
            'reply_count?': 'number.integer',
            'reply_to_post_number?': 'string | null',
            'reviewable_id?': 'string | null',
            'reviewable_score_count?': 'number.integer',
            'reviewable_score_pending_count?': 'number.integer',
            'score?': 'number',
            'staff?': 'boolean',
            'topic_html_title?': 'string',
            'topic_id?': 'number.integer',
            'topic_slug?': 'string',
            'topic_title?': 'string',
            'trust_level?': 'number.integer',
            'updated_at?': 'string',
            'user_deleted?': 'boolean',
            'user_id?': 'number.integer',
            'user_title?': 'string | null',
            'username?': 'string',
            'version?': 'number.integer',
            'wiki?': 'boolean',
            'yours?': 'boolean',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsJson: t.procedure
    .input(
      type({
        'archetype?': type('string').describe('Required for new private message.'),
        'category?': type('number.integer').describe(
          'Optional if creating a new topic, and ignored if creating\na new post.',
        ),
        'created_at?': 'string',
        'embed_url?': type('string').describe(
          'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
        ),
        'external_id?': type('string').describe(
          'Provide an external_id from a remote system to associate\na forum topic with that id.',
        ),
        raw: 'string',
        'target_recipients?': type('string').describe(
          'Required for private message, comma separated.',
        ),
        'target_usernames?': type('string').describe('Deprecated. Use target_recipients instead.'),
        'title?': type('string').describe(
          'Required if creating a new topic or new private message.',
        ),
        'topic_id?': type('number.integer').describe('Required if creating a new post.'),
        '+': 'reject',
      }),
    )
    .output(
      type({
        actions_summary: type(
          type({ can_act: 'boolean', id: 'number.integer', '+': 'reject' }),
        ).array(),
        admin: 'boolean',
        avatar_template: 'string',
        bookmarked: 'boolean',
        can_delete: 'boolean',
        can_edit: 'boolean',
        can_recover: 'boolean',
        can_view_edit_history: 'boolean',
        can_wiki: 'boolean',
        cooked: 'string',
        created_at: 'string',
        deleted_at: 'string | null',
        display_username: 'string | null',
        draft_sequence: 'number.integer',
        edit_reason: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        hidden: 'boolean',
        id: 'number.integer',
        incoming_link_count: 'number.integer',
        'mentioned_users?': 'unknown[]',
        moderator: 'boolean',
        name: 'string | null',
        post_number: 'number.integer',
        post_type: 'number.integer',
        primary_group_name: 'string | null',
        quote_count: 'number.integer',
        'raw?': 'string',
        readers_count: 'number.integer',
        reads: 'number.integer',
        reply_count: 'number.integer',
        reply_to_post_number: 'string | null',
        reviewable_id: 'string | null',
        reviewable_score_count: 'number.integer',
        reviewable_score_pending_count: 'number.integer',
        score: 'number.integer',
        staff: 'boolean',
        topic_id: 'number.integer',
        topic_slug: 'string',
        trust_level: 'number.integer',
        updated_at: 'string',
        user_deleted: 'boolean',
        user_id: 'number.integer',
        user_title: 'string | null',
        username: 'string',
        version: 'number.integer',
        wiki: 'boolean',
        yours: 'boolean',
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
