import { t, type UnwrapSchema } from 'elysia'

export const OrgStackRegionsModel = {
  getOrgStackRegionsQuery: t.Object({
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    regionSlugOrId: t.Optional(t.String()),
  }),
} as const

export type OrgStackRegionsModel = {
  [k in keyof typeof OrgStackRegionsModel]: UnwrapSchema<(typeof OrgStackRegionsModel)[k]>
}
