import { t, type UnwrapSchema } from 'elysia'

export const OrganisationModel = {
  getOrganisationsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getOrganisationActionsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getOrganisationCISSettingsParams: t.Object({ OrganisationID: t.String({ format: 'uuid' }) }),
  getOrganisationCISSettingsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type OrganisationModel = {
  [k in keyof typeof OrganisationModel]: UnwrapSchema<(typeof OrganisationModel)[k]>
}
