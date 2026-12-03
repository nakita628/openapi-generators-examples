import { t, type UnwrapSchema } from 'elysia'

export const AskAccessModel = {
  postByNamespaceByRepoAskAccessParams: t.Object({ namespace: t.String(), repo: t.String() }),
  postByNamespaceByRepoAskAccessBody: t.Record(t.String(), t.Unknown()),
  postByNamespaceByRepoAskAccessResponse303: t.Unknown(),
} as const

export type AskAccessModel = {
  [k in keyof typeof AskAccessModel]: UnwrapSchema<(typeof AskAccessModel)[k]>
}
