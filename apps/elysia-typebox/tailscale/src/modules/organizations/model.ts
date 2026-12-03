import { t, type UnwrapSchema } from 'elysia'

export const OrganizationsModel = {
  listOrganizationTailnetsParams: t.Object({ organization: t.String({ example: '-' }) }),
  listOrganizationTailnetsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    cursor: t.Optional(t.String()),
  }),
  createOrganizationTailnetParams: t.Object({ organization: t.String({ example: '-' }) }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
