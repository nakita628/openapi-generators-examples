import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  GradeLevelsResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const teachersRouter = t.router({
  getTeachers: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersId: t.procedure
    .input(type({ id: 'string', 'include?': 'string' }))
    .output(TeacherResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdDistrict: t.procedure
    .input(type({ id: 'string' }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdGradeLevels: t.procedure
    .input(type({ id: 'string' }))
    .output(GradeLevelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdSchool: t.procedure
    .input(type({ id: 'string' }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdSections: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    )
    .output(SectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeachersIdStudents: t.procedure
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
})
