import { t, type UnwrapSchema } from 'elysia'

export const MessagesModel = {
  GetMessageParams: t.Object({
    parent_id: t.String({ title: 'ID', description: 'Message ID', writeOnly: true }),
  }),
  UpdateMessagePartialParams: t.Object({ parent_id: t.String() }),
  UpdateMessageParams: t.Object({ parent_id: t.String() }),
  DeleteMessageParams: t.Object({
    parent_id: t.String({ title: 'ID', description: 'Message ID to delete', writeOnly: true }),
  }),
  DeleteMessageQuery: t.Object({
    hard: t.Optional(
      t.Boolean({
        title: 'Hard',
        description: 'Delete all message reactions and replies as well',
        writeOnly: true,
      }),
    ),
  }),
  RunMessageActionParams: t.Object({
    parent_id: t.String({ title: 'ID', description: 'Message ID', writeOnly: true }),
  }),
  CommitMessageParams: t.Object({ parent_id: t.String({ writeOnly: true }) }),
  SendReactionParams: t.Object({
    parent_id: t.String({
      title: 'ID',
      description: 'Message ID to send reaction for',
      writeOnly: true,
    }),
  }),
  DeleteReactionParams: t.Object({
    parent_id: t.String({
      title: 'ID',
      description: 'Message ID to remove reaction from',
      writeOnly: true,
    }),
    type: t.String({ title: 'Type', description: 'Reaction type to remove', writeOnly: true }),
  }),
  DeleteReactionQuery: t.Object({
    user_id: t.Optional(
      t.String({
        title: 'User ID',
        description: '**Server-side only**. User ID which server acts upon',
        writeOnly: true,
      }),
    ),
  }),
  GetReactionsParams: t.Object({
    parent_id: t.String({ title: 'ID', description: 'Message ID', writeOnly: true }),
  }),
  GetReactionsQuery: t.Object({
    limit: t.Optional(
      t.Number({ title: 'Limit', description: 'Number of records to return', writeOnly: true }),
    ),
    offset: t.Optional(
      t.Number({ title: 'Offset', description: 'Number of records to offset', writeOnly: true }),
    ),
  }),
  TranslateMessageParams: t.Object({ parent_id: t.String() }),
  GetRepliesParams: t.Object({
    parent_id: t.String({
      title: 'Parent ID',
      description: 'ID of a message which replies to return',
      writeOnly: true,
    }),
  }),
  GetRepliesQuery: t.Object({
    id_gte: t.Optional(t.String()),
    id_gt: t.Optional(t.String()),
    id_lte: t.Optional(t.String()),
    id_lt: t.Optional(t.String()),
    created_at_after_or_equal: t.Optional(t.Date()),
    created_at_after: t.Optional(t.Date()),
    created_at_before_or_equal: t.Optional(t.Date()),
    created_at_before: t.Optional(t.Date()),
    id_around: t.Optional(t.String()),
    created_at_around: t.Optional(t.Date()),
  }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
