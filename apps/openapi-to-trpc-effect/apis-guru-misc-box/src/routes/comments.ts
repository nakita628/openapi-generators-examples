import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommentSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  postComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          item: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'The ID of the item',
                jsonSchemaExamples: ['11446498'],
              }),
              type: Schema.Literals(['file', 'comment']).annotate({
                description: 'The type of the item that this comment will be placed on.',
                jsonSchemaExamples: ['file'],
              }),
            }).annotate({ description: 'The item to attach the comment to.' }),
          ),
          message: Schema.String.annotate({
            description:
              'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
            jsonSchemaExamples: ['Review completed!'],
          }),
          tagged_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
              jsonSchemaExamples: ['@[1234:John] Review completed!'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of the comment to update',
              jsonSchemaExamples: ['Review completed!'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsCommentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
