import { t, type UnwrapSchema } from 'elysia'

export const PostActionsJsonModel = {
  performPostActionHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  performPostActionBody: t.Object(
    {
      id: t.Integer({
        maximum: 9007199254740991,
        description: 'The ID of the post to perform the action on',
      }),
      post_action_type_id: t.Integer({
        maximum: 9007199254740991,
        description: 'The ID of the post action type (e.g., 2 for like)',
      }),
      flag_topic: t.Optional(t.Boolean({ description: 'Whether to flag the entire topic' })),
    },
    { additionalProperties: false },
  ),
  performPostActionResponse200: t.Object({
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the post' }),
    name: t.String({ description: 'The name of the post author' }),
    username: t.String({ description: 'The username of the post author' }),
    avatar_template: t.String({ description: "Template for the author's avatar URL" }),
    created_at: t.String({ description: 'When the post was created' }),
    cooked: t.String({ description: 'The HTML content of the post' }),
    post_number: t.Integer({
      maximum: 9007199254740991,
      description: 'The post number within the topic',
    }),
    post_type: t.Integer({ maximum: 9007199254740991, description: 'The type of post' }),
    posts_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total posts count for the user',
    }),
    updated_at: t.String({ description: 'When the post was last updated' }),
    reply_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of replies to this post',
    }),
    reply_to_post_number: t.Union([
      t.String({ description: 'Post number this post is replying to' }),
      t.Null(),
    ]),
    quote_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of times this post has been quoted',
    }),
    incoming_link_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of incoming links to this post',
    }),
    reads: t.Integer({ maximum: 9007199254740991, description: 'Number of reads' }),
    readers_count: t.Integer({ maximum: 9007199254740991, description: 'Number of readers' }),
    score: t.Number({ description: 'Post score' }),
    yours: t.Boolean({ description: 'Whether this post belongs to the current user' }),
    topic_id: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the topic this post belongs to',
    }),
    topic_slug: t.String({ description: 'Slug of the topic this post belongs to' }),
    display_username: t.String({ description: 'Display username of the post author' }),
    primary_group_name: t.Union([
      t.String({ description: 'Primary group name of the author' }),
      t.Null(),
    ]),
    flair_name: t.Union([t.String({ description: 'Flair name of the author' }), t.Null()]),
    flair_url: t.Union([t.String({ description: 'Flair URL of the author' }), t.Null()]),
    flair_bg_color: t.Union([
      t.String({ description: 'Flair background color of the author' }),
      t.Null(),
    ]),
    flair_color: t.Union([t.String({ description: 'Flair color of the author' }), t.Null()]),
    flair_group_id: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Flair group ID of the author' }),
      t.Null(),
    ]),
    badges_granted: t.Array(t.Unknown(), { description: 'Badges granted to the user' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Version number of the post' }),
    can_edit: t.Boolean({ description: 'Whether the current user can edit this post' }),
    can_delete: t.Boolean({ description: 'Whether the current user can delete this post' }),
    can_recover: t.Boolean({ description: 'Whether the current user can recover this post' }),
    can_see_hidden_post: t.Boolean({
      description: 'Whether the current user can see hidden posts',
    }),
    can_wiki: t.Boolean({ description: 'Whether the current user can wiki this post' }),
    user_title: t.Union([t.String({ description: 'Title of the post author' }), t.Null()]),
    bookmarked: t.Boolean({ description: 'Whether the post is bookmarked by the current user' }),
    actions_summary: t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'ID of the action type (e.g., 2 for like)',
          }),
        ),
        count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this action has been performed',
          }),
        ),
        acted: t.Optional(
          t.Boolean({ description: 'Whether the current user has performed this\naction' }),
        ),
        can_undo: t.Optional(
          t.Boolean({ description: 'Whether the current user can undo this action' }),
        ),
        can_act: t.Optional(
          t.Boolean({ description: 'Whether the current user can perform this action' }),
        ),
      }),
      { description: 'Summary of actions performed on this post' },
    ),
    moderator: t.Boolean({ description: 'Whether the post author is a moderator' }),
    admin: t.Boolean({ description: 'Whether the post author is an admin' }),
    staff: t.Boolean({ description: 'Whether the post author is staff' }),
    user_id: t.Integer({ maximum: 9007199254740991, description: 'ID of the post author' }),
    hidden: t.Boolean({ description: 'Whether the post is hidden' }),
    trust_level: t.Integer({
      maximum: 9007199254740991,
      description: 'Trust level of the post author',
    }),
    deleted_at: t.Union([t.String({ description: 'When the post was deleted' }), t.Null()]),
    user_deleted: t.Boolean({ description: 'Whether the post was deleted by the user' }),
    edit_reason: t.Union([t.String({ description: 'Reason for the last edit' }), t.Null()]),
    can_view_edit_history: t.Boolean({
      description: 'Whether the current user can view edit history',
    }),
    wiki: t.Boolean({ description: 'Whether this is a wiki post' }),
    reviewable_id: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the reviewable if this post is under review',
      }),
      t.Null(),
    ]),
    reviewable_score_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of reviewable scores',
    }),
    reviewable_score_pending_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of pending reviewable scores',
    }),
    post_url: t.String({ description: 'URL of the post' }),
  }),
} as const

export type PostActionsJsonModel = {
  [k in keyof typeof PostActionsJsonModel]: UnwrapSchema<(typeof PostActionsJsonModel)[k]>
}
