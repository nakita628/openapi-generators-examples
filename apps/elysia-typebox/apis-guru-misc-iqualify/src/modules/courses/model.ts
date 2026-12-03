import { t, type UnwrapSchema } from 'elysia'
import { CourseResponseSchema } from '../../components/schemas'

export const CoursesModel = {
  getCoursesResponse200: t.Array(CourseResponseSchema, { title: 'Courses' }),
  getCoursesByRootContentIdParams: t.Object({ rootContentId: t.String() }),
  getCoursesByRootContentIdActivationsParams: t.Object({ rootContentId: t.String() }),
  putCoursesByRootContentIdMetadataCategoryParams: t.Object({ rootContentId: t.String() }),
  putCoursesByRootContentIdMetadataCategoryBody: t.Object(
    { category: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  putCoursesByRootContentIdMetadataLevelParams: t.Object({ rootContentId: t.String() }),
  putCoursesByRootContentIdMetadataLevelBody: t.Object(
    { level: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  putCoursesByRootContentIdMetadataTagsParams: t.Object({ rootContentId: t.String() }),
  putCoursesByRootContentIdMetadataTagsBody: t.Object(
    { tags: t.Optional(t.Array(t.String())) },
    { additionalProperties: false },
  ),
  putCoursesByRootContentIdMetadataTopicParams: t.Object({ rootContentId: t.String() }),
  putCoursesByRootContentIdMetadataTopicBody: t.Object(
    { topic: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getCoursesByRootContentIdPermissionsParams: t.Object({ rootContentId: t.String() }),
  postCoursesByRootContentIdPermissionsByUserEmailParams: t.Object({
    rootContentId: t.String(),
    userEmail: t.String(),
  }),
  postCoursesByRootContentIdPermissionsByUserEmailBody: t.Object(
    {
      isBuilder: t.Optional(t.Boolean({ default: true })),
      isReviewer: t.Optional(t.Boolean({ default: false })),
    },
    { title: 'permission to be granted to the user.' },
  ),
  postCoursesByRootContentIdPermissionsByUserEmailResponse201: t.Object({
    contentId: t.Optional(t.String()),
  }),
} as const

export type CoursesModel = {
  [k in keyof typeof CoursesModel]: UnwrapSchema<(typeof CoursesModel)[k]>
}
