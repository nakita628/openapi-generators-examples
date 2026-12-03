import { t, type UnwrapSchema } from 'elysia'

export const StudentsModel = {
  getStudentsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getStudentParams: t.Object({ id: t.String() }),
  getStudentQuery: t.Object({ include: t.Optional(t.String()) }),
  getContactsForStudentParams: t.Object({ id: t.String() }),
  getContactsForStudentQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getDistrictForStudentParams: t.Object({ id: t.String() }),
  getSchoolForStudentParams: t.Object({ id: t.String() }),
  getSectionsForStudentParams: t.Object({ id: t.String() }),
  getSectionsForStudentQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
  getTeachersForStudentParams: t.Object({ id: t.String() }),
  getTeachersForStudentQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
} as const

export type StudentsModel = {
  [k in keyof typeof StudentsModel]: UnwrapSchema<(typeof StudentsModel)[k]>
}
