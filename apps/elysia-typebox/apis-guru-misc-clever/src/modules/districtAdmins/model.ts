import { t, type UnwrapSchema } from 'elysia'

export const DistrictAdminsModel = {
  getDistrictAdminsQuery: t.Object({
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    show_links: t.Optional(t.String()),
  }),
  getDistrictAdminParams: t.Object({ id: t.String() }),
} as const

export type DistrictAdminsModel = {
  [k in keyof typeof DistrictAdminsModel]: UnwrapSchema<(typeof DistrictAdminsModel)[k]>
}
