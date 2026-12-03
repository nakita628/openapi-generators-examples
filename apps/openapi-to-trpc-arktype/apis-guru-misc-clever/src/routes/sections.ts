import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sectionsRouter = t.router({
  getSections: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    )
    .output(SectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdDistrict: t.procedure
    .input(type({ id: 'string' }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdSchool: t.procedure
    .input(type({ id: 'string' }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdStudents: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    )
    .output(StudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdTeacher: t.procedure
    .input(type({ id: 'string' }))
    .output(TeacherResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsIdTeachers: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
