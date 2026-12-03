import { t, type UnwrapSchema } from 'elysia'

export const SchoolsModel = {
  getSchoolsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getSchoolParams: t.Object({ id: t.String() }),
  getDistrictForSchoolParams: t.Object({ id: t.String() }),
  getSectionsForSchoolParams: t.Object({ id: t.String() }),
  getSectionsForSchoolQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getStudentsForSchoolParams: t.Object({ id: t.String() }),
  getStudentsForSchoolQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getTeachersForSchoolParams: t.Object({ id: t.String() }),
  getTeachersForSchoolQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
} as const

export type SchoolsModel = {
  [k in keyof typeof SchoolsModel]: UnwrapSchema<(typeof SchoolsModel)[k]>
}
