import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tRouter = t.router({
  getTIdPostsJson: t.procedure
    .input(type({ id: 'string', 'post_ids[]': 'number.integer' }))
    .output(
      type({
        'post_stream?': type({
          'posts?': type(
            type({
              'id?': 'number.integer',
              'name?': 'string | null',
              'username?': 'string',
              'avatar_template?': 'string',
              'created_at?': 'string',
              'cooked?': 'string',
              'post_number?': 'number.integer',
              'post_type?': 'number.integer',
              'updated_at?': 'string',
              'reply_count?': 'number.integer',
              'reply_to_post_number?': 'string | null',
              'quote_count?': 'number.integer',
              'incoming_link_count?': 'number.integer',
              'reads?': 'number.integer',
              'readers_count?': 'number.integer',
              'score?': 'number',
              'yours?': 'boolean',
              'topic_id?': 'number.integer',
              'topic_slug?': 'string',
              'display_username?': 'string | null',
              'primary_group_name?': 'string | null',
              'flair_name?': 'string | null',
              'flair_url?': 'string | null',
              'flair_bg_color?': 'string | null',
              'flair_color?': 'string | null',
              'version?': 'number.integer',
              'can_edit?': 'boolean',
              'can_delete?': 'boolean',
              'can_recover?': 'boolean',
              'can_wiki?': 'boolean',
              'read?': 'boolean',
              'user_title?': 'string | null',
              'actions_summary?': type(
                type({ 'id?': 'number.integer', 'can_act?': 'boolean' }),
              ).array(),
              'moderator?': 'boolean',
              'admin?': 'boolean',
              'staff?': 'boolean',
              'user_id?': 'number.integer',
              'hidden?': 'boolean',
              'trust_level?': 'number.integer',
              'deleted_at?': 'string | null',
              'user_deleted?': 'boolean',
              'edit_reason?': 'string | null',
              'can_view_edit_history?': 'boolean',
              'wiki?': 'boolean',
              'reviewable_id?': 'number.integer',
              'reviewable_score_count?': 'number.integer',
              'reviewable_score_pending_count?': 'number.integer',
            }),
          ).array(),
        }),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTIdJson: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        post_stream: type({
          posts: type(
            type({
              id: 'number.integer',
              name: 'string',
              username: 'string',
              avatar_template: 'string',
              created_at: 'string',
              cooked: 'string',
              post_number: 'number.integer',
              post_type: 'number.integer',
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
              display_username: 'string',
              primary_group_name: 'string | null',
              flair_name: 'string | null',
              flair_url: 'string | null',
              flair_bg_color: 'string | null',
              flair_color: 'string | null',
              version: 'number.integer',
              can_edit: 'boolean',
              can_delete: 'boolean',
              can_recover: 'boolean',
              'can_see_hidden_post?': 'boolean',
              can_wiki: 'boolean',
              link_counts: type(
                type({
                  url: 'string',
                  internal: 'boolean',
                  reflection: 'boolean',
                  title: 'string',
                  clicks: 'number.integer',
                  '+': 'reject',
                }),
              ).array(),
              read: 'boolean',
              user_title: 'string | null',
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
              reviewable_id: 'number.integer',
              reviewable_score_count: 'number.integer',
              reviewable_score_pending_count: 'number.integer',
              '+': 'reject',
            }),
          ).array(),
          stream: 'unknown[]',
          '+': 'reject',
        }),
        timeline_lookup: 'unknown[]',
        suggested_topics: type(
          type({
            id: 'number.integer',
            title: 'string',
            fancy_title: 'string',
            slug: 'string',
            posts_count: 'number.integer',
            reply_count: 'number.integer',
            highest_post_number: 'number.integer',
            image_url: 'string | null',
            created_at: 'string',
            last_posted_at: 'string | null',
            bumped: 'boolean',
            bumped_at: 'string',
            archetype: 'string',
            unseen: 'boolean',
            pinned: 'boolean',
            unpinned: 'string | null',
            excerpt: 'string',
            visible: 'boolean',
            closed: 'boolean',
            archived: 'boolean',
            bookmarked: 'string | null',
            liked: 'string | null',
            tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
            tags_descriptions: type({ '+': 'reject' }),
            like_count: 'number.integer',
            views: 'number.integer',
            category_id: 'number.integer',
            featured_link: 'string | null',
            posters: type(
              type({
                extras: 'string',
                description: 'string',
                user: type({
                  id: 'number.integer',
                  username: 'string',
                  name: 'string',
                  avatar_template: 'string',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
            ).array(),
            '+': 'reject',
          }),
        ).array(),
        tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
        tags_descriptions: type({ '+': 'reject' }),
        id: 'number.integer',
        title: 'string',
        fancy_title: 'string',
        posts_count: 'number.integer',
        created_at: 'string',
        views: 'number.integer',
        reply_count: 'number.integer',
        like_count: 'number.integer',
        last_posted_at: 'string | null',
        visible: 'boolean',
        closed: 'boolean',
        archived: 'boolean',
        has_summary: 'boolean',
        archetype: 'string',
        slug: 'string',
        category_id: 'number.integer',
        word_count: 'number.integer | null',
        deleted_at: 'string | null',
        user_id: 'number.integer',
        featured_link: 'string | null',
        pinned_globally: 'boolean',
        pinned_at: 'string | null',
        pinned_until: 'string | null',
        image_url: 'string | null',
        slow_mode_seconds: 'number.integer',
        draft: 'string | null',
        draft_key: 'string',
        draft_sequence: 'number.integer',
        unpinned: 'string | null',
        pinned: 'boolean',
        'current_post_number?': 'number.integer',
        highest_post_number: 'number.integer | null',
        deleted_by: 'string | null',
        has_deleted: 'boolean',
        actions_summary: type(
          type({
            id: 'number.integer',
            count: 'number.integer',
            hidden: 'boolean',
            can_act: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        chunk_size: 'number.integer',
        bookmarked: 'boolean',
        bookmarks: 'unknown[]',
        topic_timer: 'string | null',
        message_bus_last_id: 'number.integer',
        participant_count: 'number.integer',
        show_read_indicator: 'boolean',
        thumbnails: 'string | null',
        slow_mode_enabled_until: 'string | null',
        details: type({
          can_edit: 'boolean',
          notification_level: 'number.integer',
          can_move_posts: 'boolean',
          can_delete: 'boolean',
          can_remove_allowed_users: 'boolean',
          can_create_post: 'boolean',
          can_reply_as_new_topic: 'boolean',
          'can_invite_to?': 'boolean',
          'can_invite_via_email?': 'boolean',
          'can_flag_topic?': 'boolean',
          can_convert_topic: 'boolean',
          can_review_topic: 'boolean',
          can_close_topic: 'boolean',
          can_archive_topic: 'boolean',
          can_split_merge_topic: 'boolean',
          can_edit_staff_notes: 'boolean',
          can_toggle_topic_visibility: 'boolean',
          can_pin_unpin_topic: 'boolean',
          'can_banner_topic?': 'boolean',
          can_moderate_category: 'boolean',
          can_remove_self_id: 'number.integer',
          'participants?': type(
            type({
              id: 'number.integer',
              username: 'string',
              name: 'string',
              avatar_template: 'string',
              post_count: 'number.integer',
              primary_group_name: 'string | null',
              flair_name: 'string | null',
              flair_url: 'string | null',
              flair_color: 'string | null',
              flair_bg_color: 'string | null',
              'flair_group_id?': 'number.integer | null',
              admin: 'boolean',
              moderator: 'boolean',
              trust_level: 'number.integer',
              '+': 'reject',
            }),
          ).array(),
          created_by: type({
            id: 'number.integer',
            username: 'string',
            name: 'string',
            avatar_template: 'string',
            '+': 'reject',
          }),
          last_poster: type({
            id: 'number.integer',
            username: 'string',
            name: 'string',
            avatar_template: 'string',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTIdJson: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTIdJson: t.procedure
    .input(
      type({
        id: 'string',
        'topic?': type({ 'title?': 'string', 'category_id?': 'number.integer' }),
      }),
    )
    .output(
      type({
        'basic_topic?': type({
          'id?': 'number.integer',
          'title?': 'string',
          'fancy_title?': 'string',
          'slug?': 'string',
          'posts_count?': 'number.integer',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTIdInviteJson: t.procedure
    .input(type({ id: 'string', 'user?': 'string', 'email?': 'string' }))
    .output(
      type({
        'user?': type({
          'id?': 'number.integer',
          'username?': 'string',
          'name?': 'string',
          'avatar_template?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTIdInviteGroupJson: t.procedure
    .input(
      type({
        id: 'string',
        'group?': type('string').describe('The name of the group to invite'),
        'should_notify?': type('boolean').describe(
          'Whether to notify the group, it defaults to true',
        ),
      }),
    )
    .output(type({ 'group?': type({ 'id?': 'number.integer', 'name?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTIdBookmarkJson: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTIdStatusJson: t.procedure
    .input(
      type({
        id: 'string',
        status: "'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'",
        enabled: "'true' | 'false'",
        'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
      }),
    )
    .output(type({ 'success?': 'string', 'topic_status_update?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTIdNotificationsJson: t.procedure
    .input(type({ id: 'string', notification_level: "'0' | '1' | '2' | '3'" }))
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTIdChangeTimestampJson: t.procedure
    .input(type({ id: 'string', timestamp: 'string' }))
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTIdTimerJson: t.procedure
    .input(
      type({
        id: 'string',
        'time?': 'string',
        'status_type?': 'string',
        'based_on_last_post?': 'boolean',
        'category_id?': 'number.integer',
      }),
    )
    .output(
      type({
        'success?': 'string',
        'execute_at?': 'string',
        'duration?': 'string | null',
        'based_on_last_post?': 'boolean',
        'closed?': 'boolean',
        'category_id?': 'number.integer | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTExternalIdExternalIdJson: t.procedure.input(type({ external_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
