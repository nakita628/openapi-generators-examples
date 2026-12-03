import { t, type UnwrapSchema } from 'elysia'

export const TeachersModel = {
  getTeachersQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getTeacherParams: t.Object({ id: t.String() }),
  getTeacherQuery: t.Object({ include: t.Optional(t.String()) }),
  getDistrictForTeacherParams: t.Object({ id: t.String() }),
  getGradeLevelsForTeacherParams: t.Object({ id: t.String() }),
  getSchoolForTeacherParams: t.Object({ id: t.String() }),
  getSectionsForTeacherParams: t.Object({ id: t.String() }),
  getSectionsForTeacherQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
  getStudentsForTeacherParams: t.Object({ id: t.String() }),
  getStudentsForTeacherQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
} as const

export type TeachersModel = {
  [k in keyof typeof TeachersModel]: UnwrapSchema<(typeof TeachersModel)[k]>
}
