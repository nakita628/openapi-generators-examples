import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const postsRouter = t.router({
  getPostsIdJson: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        id: 'number.integer',
        username: 'string',
        avatar_template: 'string',
        created_at: 'string',
        cooked: 'string',
        post_number: 'number.integer',
        post_type: 'number.integer',
        posts_count: 'number.integer',
        updated_at: 'string',
        reply_count: 'number.integer',
        reply_to_post_number: 'string | null',
        quote_count: 'number.integer',
        incoming_link_count: 'number.integer',
        reads: 'number.integer',
        readers_count: 'number.integer',
        score: 'number',
        yours: 'boolean',
        topic_id: 'number.integer',
        topic_slug: 'string',
        primary_group_name: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        'flair_group_id?': 'number.integer | null',
        version: 'number.integer',
        can_edit: 'boolean',
        can_delete: 'boolean',
        can_recover: 'boolean',
        'can_see_hidden_post?': 'boolean',
        can_wiki: 'boolean',
        user_title: 'string | null',
        bookmarked: 'boolean',
        raw: 'string',
        actions_summary: type(
          type({
            id: type('number.integer').describe('`2`: like, `3`, `4`, `6`, `7`, `8`: flag'),
            'count?': 'number.integer',
            'acted?': 'boolean',
            'can_undo?': 'boolean',
            'can_act?': 'boolean',
            '+': 'reject',
          }),
        ).array(),
        moderator: 'boolean',
        admin: 'boolean',
        staff: 'boolean',
        user_id: 'number.integer',
        hidden: 'boolean',
        trust_level: 'number.integer',
        deleted_at: 'string | null',
        user_deleted: 'boolean',
        edit_reason: 'string | null',
        can_view_edit_history: 'boolean',
        wiki: 'boolean',
        reviewable_id: 'number.integer | null',
        reviewable_score_count: 'number.integer',
        reviewable_score_pending_count: 'number.integer',
        post_url: 'string',
        'mentioned_users?': 'unknown[]',
        'name?': 'string | null',
        'display_username?': 'string | null',
        '+': 'delete',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsIdJson: t.procedure
    .input(
      type({
        id: 'string',
        'post?': type({ raw: 'string', 'edit_reason?': 'string', '+': 'reject' }),
        'bypass_bump?': type('boolean').describe(
          'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
        ),
      }),
    )
    .output(
      type({
        post: type({
          id: 'number.integer',
          username: 'string',
          avatar_template: 'string',
          created_at: 'string',
          cooked: 'string',
          post_number: 'number.integer',
          post_type: 'number.integer',
          posts_count: 'number.integer',
          updated_at: 'string',
          reply_count: 'number.integer',
          reply_to_post_number: 'string | null',
          quote_count: 'number.integer',
          incoming_link_count: 'number.integer',
          reads: 'number.integer',
          readers_count: 'number.integer',
          score: 'number',
          yours: 'boolean',
          topic_id: 'number.integer',
          topic_slug: 'string',
          primary_group_name: 'string | null',
          flair_name: 'string | null',
          flair_url: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          'flair_group_id?': 'number.integer | null',
          'badges_granted?': 'unknown[]',
          version: 'number.integer',
          can_edit: 'boolean',
          can_delete: 'boolean',
          can_recover: 'boolean',
          'can_see_hidden_post?': 'boolean',
          can_wiki: 'boolean',
          user_title: 'string | null',
          bookmarked: 'boolean',
          raw: 'string',
          actions_summary: type(
            type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
          ).array(),
          moderator: 'boolean',
          admin: 'boolean',
          staff: 'boolean',
          user_id: 'number.integer',
          draft_sequence: 'number.integer',
          hidden: 'boolean',
          trust_level: 'number.integer',
          deleted_at: 'string | null',
          user_deleted: 'boolean',
          edit_reason: 'string | null',
          can_view_edit_history: 'boolean',
          wiki: 'boolean',
          reviewable_id: 'number.integer | null',
          reviewable_score_count: 'number.integer',
          reviewable_score_pending_count: 'number.integer',
          post_url: 'string',
          'post_localizations?': 'unknown[]',
          'mentioned_users?': 'unknown[]',
          'name?': 'string | null',
          'display_username?': 'string | null',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostsIdJson: t.procedure
    .input(
      type({
        id: 'number.integer',
        'force_destroy?': type('boolean').describe(
          'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsIdRepliesJson: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(
        type({
          id: 'number.integer',
          name: 'string | null',
          username: 'string',
          avatar_template: 'string',
          created_at: 'string',
          cooked: 'string',
          post_number: 'number.integer',
          post_type: 'number.integer',
          posts_count: 'number.integer',
          updated_at: 'string',
          reply_count: 'number.integer',
          reply_to_post_number: 'number.integer',
          quote_count: 'number.integer',
          incoming_link_count: 'number.integer',
          reads: 'number.integer',
          readers_count: 'number.integer',
          score: 'number',
          yours: 'boolean',
          topic_id: 'number.integer',
          topic_slug: 'string',
          display_username: 'string | null',
          primary_group_name: 'string | null',
          flair_name: 'string | null',
          flair_url: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          'flair_group_id?': 'number.integer | null',
          version: 'number.integer',
          can_edit: 'boolean',
          can_delete: 'boolean',
          can_recover: 'boolean',
          can_see_hidden_post: 'boolean',
          can_wiki: 'boolean',
          user_title: 'string | null',
          reply_to_user: type({
            'id?': 'number.integer',
            username: 'string',
            'name?': 'string',
            avatar_template: 'string',
            '+': 'reject',
          }),
          bookmarked: 'boolean',
          actions_summary: type(
            type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
          ).array(),
          moderator: 'boolean',
          admin: 'boolean',
          staff: 'boolean',
          user_id: 'number.integer',
          hidden: 'boolean',
          trust_level: 'number.integer',
          deleted_at: 'string | null',
          user_deleted: 'boolean',
          edit_reason: 'string | null',
          can_view_edit_history: 'boolean',
          wiki: 'boolean',
          reviewable_id: 'number.integer | null',
          reviewable_score_count: 'number.integer',
          reviewable_score_pending_count: 'number.integer',
          post_url: 'string',
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsIdLockedJson: t.procedure
    .input(
      type({
        id: 'string',
        locked: type('string').describe('Whether to lock the post (true/false)'),
      }),
    )
    .output(type({ locked: type('boolean').describe('Whether the post is locked') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
