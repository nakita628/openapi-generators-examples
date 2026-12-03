import { t, type UnwrapSchema } from 'elysia'

export const OrganizationsModel = {
  getOrganizationsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postOrganizationsHeaders: t.Object({ 'content-type': t.String() }),
  getOrganizationsByOrganizationIdParams: t.Object({ organizationId: t.String() }),
  optionsOrganizationsByOrganizationIdParams: t.Object({ organizationId: t.String() }),
  patchOrganizationsByOrganizationIdParams: t.Object({ organizationId: t.String() }),
  patchOrganizationsByOrganizationIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
