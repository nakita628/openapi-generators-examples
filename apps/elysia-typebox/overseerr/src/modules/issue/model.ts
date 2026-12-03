import { t, type UnwrapSchema } from 'elysia'
import { IssueSchema, PageInfoSchema } from '../../components/schemas'

export const IssueModel = {
  getIssueQuery: t.Object({
    take: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 20 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    skip: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 0 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['added', 'modified'], { default: 'added' })),
    filter: t.Optional(t.UnionEnum(['all', 'open', 'resolved'], { default: 'open' })),
    requestedBy: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 1 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getIssueResponse200: t.Object({
    pageInfo: t.Optional(PageInfoSchema),
    results: t.Optional(t.Array(IssueSchema)),
  }),
  postIssueBody: t.Object({
    issueType: t.Optional(t.Number()),
    message: t.Optional(t.String()),
    mediaId: t.Optional(t.Number()),
  }),
  getIssueCountResponse200: t.Object({
    total: t.Optional(t.Number()),
    video: t.Optional(t.Number()),
    audio: t.Optional(t.Number()),
    subtitles: t.Optional(t.Number()),
    others: t.Optional(t.Number()),
    open: t.Optional(t.Number()),
    closed: t.Optional(t.Number()),
  }),
  getIssueByIssueIdParams: t.Object({ issueId: t.Number({ example: 1 }) }),
  deleteIssueByIssueIdParams: t.Object({ issueId: t.String() }),
  postIssueByIssueIdCommentParams: t.Object({ issueId: t.Number({ example: 1 }) }),
  postIssueByIssueIdCommentBody: t.Object({ message: t.String() }),
  postIssueByIssueIdByStatusParams: t.Object({
    issueId: t.String({ example: '1' }),
    status: t.UnionEnum(['open', 'resolved'], { default: undefined }),
  }),
} as const

export type IssueModel = { [k in keyof typeof IssueModel]: UnwrapSchema<(typeof IssueModel)[k]> }
