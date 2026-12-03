import { t, type UnwrapSchema } from 'elysia'

export const InvitesModel = {
  invite_fetch_fetchParams: t.Object({ target: t.String() }),
  invite_join_joinParams: t.Object({ target: t.String() }),
  invite_delete_deleteParams: t.Object({ target: t.String() }),
  invite_delete_deleteHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
} as const

export type InvitesModel = {
  [k in keyof typeof InvitesModel]: UnwrapSchema<(typeof InvitesModel)[k]>
}
