import { t, type UnwrapSchema } from 'elysia'

export const CommentsModel = {
  comments_readParams: t.Object({ comment_id: t.String() }),
  comments_putParams: t.Object({ comment_id: t.String() }),
  comments_putBody: t.Object(
    {},
    {
      example: {
        data: {
          attributes: { content: 'changed comment content' },
          id: '{comment_id}',
          type: 'comments',
        },
      },
    },
  ),
  comments_deleteParams: t.Object({ comment_id: t.String() }),
} as const

export type CommentsModel = {
  [k in keyof typeof CommentsModel]: UnwrapSchema<(typeof CommentsModel)[k]>
}
