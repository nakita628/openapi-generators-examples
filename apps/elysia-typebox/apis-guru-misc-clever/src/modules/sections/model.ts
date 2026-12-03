import { t, type UnwrapSchema } from 'elysia'

export const SectionsModel = {
  getSectionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getSectionParams: t.Object({ id: t.String() }),
  getDistrictForSectionParams: t.Object({ id: t.String() }),
  getSchoolForSectionParams: t.Object({ id: t.String() }),
  getStudentsForSectionParams: t.Object({ id: t.String() }),
  getStudentsForSectionQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
  getTeacherForSectionParams: t.Object({ id: t.String() }),
  getTeachersForSectionParams: t.Object({ id: t.String() }),
  getTeachersForSectionQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
} as const

export type SectionsModel = {
  [k in keyof typeof SectionsModel]: UnwrapSchema<(typeof SectionsModel)[k]>
}
