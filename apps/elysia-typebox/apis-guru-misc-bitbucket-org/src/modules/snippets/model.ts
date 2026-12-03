import { t, type UnwrapSchema } from 'elysia'

export const SnippetsModel = {
  getSnippetsQuery: t.Object({
    role: t.Optional(t.UnionEnum(['owner', 'contributor', 'member'], { default: undefined })),
  }),
  getSnippetsByWorkspaceParams: t.Object({ workspace: t.String() }),
  getSnippetsByWorkspaceQuery: t.Object({
    role: t.Optional(t.UnionEnum(['owner', 'contributor', 'member'], { default: undefined })),
  }),
  postSnippetsByWorkspaceParams: t.Object({ workspace: t.String() }),
  getSnippetsByWorkspaceByEncoded_idParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  putSnippetsByWorkspaceByEncoded_idParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  deleteSnippetsByWorkspaceByEncoded_idParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idCommentsParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  postSnippetsByWorkspaceByEncoded_idCommentsParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idCommentsByComment_idParams: t.Object({
    comment_id: t.Integer({ maximum: 9007199254740991 }),
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  putSnippetsByWorkspaceByEncoded_idCommentsByComment_idParams: t.Object({
    comment_id: t.Integer({ maximum: 9007199254740991 }),
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  deleteSnippetsByWorkspaceByEncoded_idCommentsByComment_idParams: t.Object({
    comment_id: t.Integer({ maximum: 9007199254740991 }),
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idCommitsParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idCommitsByRevisionParams: t.Object({
    encoded_id: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idFilesByPathParams: t.Object({
    encoded_id: t.String(),
    path: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idWatchParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  putSnippetsByWorkspaceByEncoded_idWatchParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  deleteSnippetsByWorkspaceByEncoded_idWatchParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idWatchersParams: t.Object({
    encoded_id: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idByRevisionParams: t.Object({
    encoded_id: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
  putSnippetsByWorkspaceByEncoded_idByRevisionParams: t.Object({
    encoded_id: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
  deleteSnippetsByWorkspaceByEncoded_idByRevisionParams: t.Object({
    encoded_id: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idByRevisionFilesByPathParams: t.Object({
    encoded_id: t.String(),
    revision: t.String(),
    path: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idByRevisionDiffParams: t.Object({
    encoded_id: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
  getSnippetsByWorkspaceByEncoded_idByRevisionDiffQuery: t.Object({ path: t.Optional(t.String()) }),
  getSnippetsByWorkspaceByEncoded_idByRevisionPatchParams: t.Object({
    encoded_id: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
} as const

export type SnippetsModel = {
  [k in keyof typeof SnippetsModel]: UnwrapSchema<(typeof SnippetsModel)[k]>
}
