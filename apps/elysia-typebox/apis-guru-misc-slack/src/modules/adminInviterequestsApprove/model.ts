import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminInviterequestsApproveModel = {
  admin_inviteRequests_approveHeaders: t.Object({ token: t.String() }),
  admin_inviteRequests_approveBody: t.Object({
    invite_request_id: t.String({ description: 'ID of the request to invite.' }),
    team_id: t.Optional(
      t.String({ description: 'ID for the workspace where the invite request was made.' }),
    ),
  }),
  admin_inviteRequests_approveResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_inviteRequests_approveResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminInviterequestsApproveModel = {
  [k in keyof typeof AdminInviterequestsApproveModel]: UnwrapSchema<
    (typeof AdminInviterequestsApproveModel)[k]
  >
}
