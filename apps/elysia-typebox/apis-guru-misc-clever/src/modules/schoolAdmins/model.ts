import { t, type UnwrapSchema } from 'elysia'

export const SchoolAdminsModel = {
  getSchoolAdminsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getSchoolAdminParams: t.Object({ id: t.String() }),
  getSchoolAdminQuery: t.Object({ include: t.Optional(t.String()) }),
  getSchoolsForSchoolAdminParams: t.Object({ id: t.String() }),
  getSchoolsForSchoolAdminQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
} as const

export type SchoolAdminsModel = {
  [k in keyof typeof SchoolAdminsModel]: UnwrapSchema<(typeof SchoolAdminsModel)[k]>
}
