import { t, type UnwrapSchema } from 'elysia'

export const IssuecommentModel = {
  getIssueCommentByCommentIdParams: t.Object({ commentId: t.String({ example: 1 }) }),
  putIssueCommentByCommentIdParams: t.Object({ commentId: t.String({ example: 1 }) }),
  putIssueCommentByCommentIdBody: t.Object({ message: t.Optional(t.String()) }),
  deleteIssueCommentByCommentIdParams: t.Object({ commentId: t.String() }),
} as const

export type IssuecommentModel = {
  [k in keyof typeof IssuecommentModel]: UnwrapSchema<(typeof IssuecommentModel)[k]>
}
