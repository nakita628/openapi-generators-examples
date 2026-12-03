import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivationResponseSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  UserPermissionSchema,
} from '../components'

const t = initTRPC.create()

export const coursesRouter = t.router({
  getCourses: t.procedure.output(type(CourseResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoursesContentId: t.procedure
    .input(type({ contentId: 'string' }))
    .output(CourseMetaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdActivations: t.procedure
    .input(type({ contentId: 'string' }))
    .output(ActivationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataCategory: t.procedure
    .input(type({ contentId: 'string', 'category?': 'string' }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataLevel: t.procedure
    .input(type({ contentId: 'string', 'level?': 'string' }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTags: t.procedure
    .input(type({ contentId: 'string', 'tags?': 'string[]' }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTopic: t.procedure
    .input(type({ contentId: 'string', 'topic?': 'string' }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdPermissions: t.procedure
    .input(type({ contentId: 'string' }))
    .output(UserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoursesRootContentIdPermissionsUserEmail: t.procedure
    .input(
      type({
        rootContentId: 'string',
        userEmail: 'string',
        'isBuilder?': 'boolean',
        'isReviewer?': 'boolean',
      }),
    )
    .output(type({ 'contentId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
