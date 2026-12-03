import { t, type UnwrapSchema } from 'elysia'

export const DistrictsModel = {
  getDistrictParams: t.Object({ id: t.String() }),
  getDistrictQuery: t.Object({ include: t.Optional(t.String()) }),
  getAdminsForDistrictParams: t.Object({ id: t.String() }),
  getSchoolsForDistrictParams: t.Object({ id: t.String() }),
  getSchoolsForDistrictQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getSectionsForDistrictParams: t.Object({ id: t.String() }),
  getSectionsForDistrictQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getDistrictStatusParams: t.Object({ id: t.String() }),
  getStudentsForDistrictParams: t.Object({ id: t.String() }),
  getStudentsForDistrictQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
  getTeachersForDistrictParams: t.Object({ id: t.String() }),
  getTeachersForDistrictQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    where: t.Optional(t.String()),
  }),
} as const

export type DistrictsModel = {
  [k in keyof typeof DistrictsModel]: UnwrapSchema<(typeof DistrictsModel)[k]>
}
