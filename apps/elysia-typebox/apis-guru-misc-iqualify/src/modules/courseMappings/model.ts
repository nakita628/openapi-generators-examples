import { t, type UnwrapSchema } from 'elysia'

export const CourseMappingsModel = {
  getCourseMappingsResponse200: t.Record(t.String(), t.String(), { title: 'course mappings' }),
  getCourseMappingsExternalcourseByExternalCourseIdParams: t.Object({
    externalCourseId: t.String(),
  }),
  getCourseMappingsExternalcourseByExternalCourseIdResponse200: t.Array(t.String()),
  getCourseMappingsByOfferingIdParams: t.Object({ offeringId: t.String() }),
  getCourseMappingsByOfferingIdResponse200: t.Array(t.String()),
  putCourseMappingsByOfferingIdByExternalCourseIdParams: t.Object({
    offeringId: t.String(),
    externalCourseId: t.String(),
  }),
  putCourseMappingsByOfferingIdByExternalCourseIdResponse200: t.Array(t.String()),
  deleteCourseMappingsByOfferingIdByExternalCourseIdParams: t.Object({
    offeringId: t.String(),
    externalCourseId: t.String(),
  }),
  deleteCourseMappingsByOfferingIdByExternalCourseIdResponse200: t.Array(t.String()),
} as const

export type CourseMappingsModel = {
  [k in keyof typeof CourseMappingsModel]: UnwrapSchema<(typeof CourseMappingsModel)[k]>
}
