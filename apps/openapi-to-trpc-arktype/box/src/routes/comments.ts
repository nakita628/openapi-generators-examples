import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentFullSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure
    .input(type({ comment_id: 'string', 'fields?': 'string[]' }))
    .output(CommentFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: 'string',
        'fields?': 'string[]',
        'message?': type('string').describe('The text of the comment to update.'),
      }),
    )
    .output(CommentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsCommentId: t.procedure.input(type({ comment_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postComments: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        message: type('string').describe(
          'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
        ),
        'tagged_message?': type('string').describe(
          "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
        ),
        item: type({
          id: type('string').describe('The ID of the item.'),
          type: type("'file' | 'comment'").describe(
            'The type of the item that this comment will be placed on.',
          ),
        }).describe('The item to attach the comment to.'),
      }),
    )
    .output(CommentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
