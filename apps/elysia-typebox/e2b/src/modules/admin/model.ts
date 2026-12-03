import { t, type UnwrapSchema } from 'elysia'
import { TeamAPIKeySchema } from '../../components/schemas'

export const AdminModel = {
  postAdminTeamsByTeamIDSandboxesKillParams: t.Object({ teamID: t.String({ format: 'uuid' }) }),
  getAdminSandboxesBySandboxIDParams: t.Object({ sandboxID: t.String() }),
  postAdminTeamsByTeamIDBuildsCancelParams: t.Object({ teamID: t.String({ format: 'uuid' }) }),
  getAdminTeamsByTeamIDApiKeysParams: t.Object({ teamID: t.String({ format: 'uuid' }) }),
  getAdminTeamsByTeamIDApiKeysResponse200: t.Array(TeamAPIKeySchema),
  postAdminTeamsByTeamIDApiKeysParams: t.Object({ teamID: t.String({ format: 'uuid' }) }),
  deleteAdminTeamsByTeamIDApiKeysByApiKeyIDParams: t.Object({
    teamID: t.String({ format: 'uuid' }),
    apiKeyID: t.String(),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
