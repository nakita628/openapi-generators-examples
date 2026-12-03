import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const postActionsJsonRouter = t.router({
  postPostActionsJson: t.procedure
    .input(
      type({
        'flag_topic?': 'boolean',
        id: 'number.integer',
        post_action_type_id: 'number.integer',
      }),
    )
    .output(
      type({
        'actions_summary?': type(
          type({
            'acted?': 'boolean',
            'can_undo?': 'boolean',
            'count?': 'number.integer',
            'id?': 'number.integer',
          }),
        ).array(),
        'admin?': 'boolean',
        'avatar_template?': 'string',
        'can_delete?': 'boolean',
        'can_edit?': 'boolean',
        'can_recover?': 'boolean',
        'can_view_edit_history?': 'boolean',
        'can_wiki?': 'boolean',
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
        'notice?': type({}),
        'post_number?': 'number.integer',
        'post_type?': 'number.integer',
        'primary_group_name?': 'string | null',
        'quote_count?': 'number.integer',
        'readers_count?': 'number.integer',
        'reads?': 'number.integer',
        'reply_count?': 'number.integer',
        'reply_to_post_number?': 'string | null',
        'reviewable_id?': 'string | null',
        'reviewable_score_count?': 'number.integer',
        'reviewable_score_pending_count?': 'number.integer',
        'score?': 'number',
        'staff?': 'boolean',
        'topic_id?': 'number.integer',
        'topic_slug?': 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
