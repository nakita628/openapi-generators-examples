import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const TeamBillableinfoModel = {
  team_billableInfoQuery: t.Object({ token: t.String(), user: t.Optional(t.String()) }),
  team_billableInfoResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  team_billableInfoResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type TeamBillableinfoModel = {
  [k in keyof typeof TeamBillableinfoModel]: UnwrapSchema<(typeof TeamBillableinfoModel)[k]>
}
