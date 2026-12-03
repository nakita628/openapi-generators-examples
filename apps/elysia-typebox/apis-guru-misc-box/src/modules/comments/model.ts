import { t, type UnwrapSchema } from 'elysia'

export const CommentsModel = {
  post_commentsQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_commentsBody: t.Object({
    item: t.Optional(
      t.Object(
        {
          id: t.String({ example: '11446498', description: 'The ID of the item' }),
          type: t.UnionEnum(['file', 'comment'], {
            example: 'file',
            description: 'The type of the item that this comment will be placed on.',
            default: undefined,
          }),
        },
        { description: 'The item to attach the comment to.' },
      ),
    ),
    message: t.String({
      example: 'Review completed!',
      description:
        'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
    }),
    tagged_message: t.Optional(
      t.String({
        example: '@[1234:John] Review completed!',
        description:
          "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
      }),
    ),
  }),
  get_comments_idParams: t.Object({ comment_id: t.String() }),
  get_comments_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_comments_idParams: t.Object({ comment_id: t.String() }),
  put_comments_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_comments_idBody: t.Object({
    message: t.Optional(
      t.String({ example: 'Review completed!', description: 'The text of the comment to update' }),
    ),
  }),
  delete_comments_idParams: t.Object({ comment_id: t.String() }),
} as const

export type CommentsModel = {
  [k in keyof typeof CommentsModel]: UnwrapSchema<(typeof CommentsModel)[k]>
}
