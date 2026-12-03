import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const courseMappingsRouter = t.router({
  getCourseMappings: t.procedure.output(type({ '[string]': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCourseMappingsExternalcourseExternalCourseId: t.procedure
    .input(type({ externalCourseId: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCourseMappingsOfferingId: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(type({ offeringId: 'string', externalCourseId: 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(type({ offeringId: 'string', externalCourseId: 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
